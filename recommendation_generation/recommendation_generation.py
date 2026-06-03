import os
import json
import csv
from neo4j import GraphDatabase
from openai import AzureOpenAI

# ==========================================
# 1. Configuration & Constants
# ==========================================

# Neo4j Database Credentials
NEO4J_URI = ""
NEO4J_USERNAME = ""
NEO4J_PASSWORD = ""

endpoint = ""
model_name = "gpt-5-mini"
deployment = "gpt-5-mini"

subscription_key = ""
api_version = ""
vector_store_id = ""

client = AzureOpenAI(
    api_version=api_version,
    azure_endpoint=endpoint,
    api_key=subscription_key,
)

# ==========================================
# 2. Data Extraction Functions
# ==========================================

def extract_whole_database(driver):
    """Pulls every node and relationship from the database into a clean dictionary."""
    print("Extracting entire database from Neo4j...")
    db_dump = {"nodes": [], "relationships": []}
    
    with driver.session() as session:
        # Extract nodes
        nodes_result = session.run("MATCH (n) RETURN elementId(n) AS id, labels(n) AS labels, properties(n) AS props")
        for record in nodes_result:
            db_dump["nodes"].append(record.data())
            
        # Extract relationships
        rels_result = session.run("MATCH (n)-[r]->(m) RETURN elementId(n) AS source_id, type(r) AS rel_type, elementId(m) AS target_id, properties(r) AS props")
        for record in rels_result:
            db_dump["relationships"].append(record.data())
            
    return db_dump

def read_student_grades(csv_filepath):
    """Parses an LMS-style wide-format CSV with semicolon delimiters."""
    print(f"Reading student grades from {csv_filepath}...")
    grades_text = "Student Grades:\n"
    
    try:
        with open(csv_filepath, mode='r', encoding='utf-8') as file:
            csv_reader = csv.reader(file, delimiter=';')
            headers = next(csv_reader) 
            
            for row in csv_reader:
                if not row or row[0].strip() == '':
                    continue 
                    
                student_id = row[0].strip()
                # Skip the header row if it accidentally gets read again, or empty student names
                if student_id.lower() == "student":
                    continue
                    
                student_grades = []
                earned_scores = {}
                max_scores = {}
                
                # Loop through the columns for this specific student
                for i, header in enumerate(headers):
                    if i >= len(row): break 
                    
                    val = row[i].strip()
                    
                    # CRITICAL: Skip empty or unattempted quizzes to save AI context!
                    if val in ["Not Attempted", "Not Available", ""]:
                        continue
                        
                    # Map the (Earned) and (Possible) columns together
                    if "(Earned)" in header:
                        q_id = header.replace("(Earned)", "").strip()
                        earned_scores[q_id] = val
                    elif "(Possible)" in header:
                        q_id = header.replace("(Possible)", "").strip()
                        max_scores[q_id] = val
                
                # Format the text nicely for the LLM
                for q_id, earned in earned_scores.items():
                    maximum = max_scores.get(q_id, "?") 
                    student_grades.append(f"- {q_id}: Score {earned}/{maximum}")
                
                # Only add the student to the prompt if they actually have grades
                if student_grades:
                    grades_text += f"\n--- Grades for {student_id} ---\n"
                    grades_text += "\n".join(student_grades) + "\n"
                    
        return grades_text
        
    except FileNotFoundError:
        return "Error: Could not find the CSV file."
    except Exception as e:
        return f"Error parsing CSV: {e}"
        
    except FileNotFoundError:
        return "Error: Could not find the CSV file."
    except Exception as e:
        return f"Error parsing CSV: {e}"

# ==========================================
# 3. Main RAG Logic
# ==========================================

def generate_recommendation():
    # A. Extract Data
    driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USERNAME, NEO4J_PASSWORD))
    try:
        student_grades_string = read_student_grades("./Grades_Detailed_View.csv")
        graph_data = extract_whole_database(driver)
        
        # B. Initialize Azure OpenAI Client
        print(f"\nSending Grades + DB to Azure OpenAI")
        
        # C. Create the ultimate RAG prompt
        user_prompt = f"""
        Here are the student's recent grades:
        {student_grades_string}
        Here is the course knowledge base you have access to:
        {json.dumps(graph_data, indent=2)}
        Student goal: 80% or higher in the course.
        
        Look at the questions they failed. Using the course knowledge base, figure out what concepts those questions test, 
        and write a short highly personalized, encouraging recommendation on what they should study next and explain why formatted per chapter.
        Do not mention ids or database structure. Only recommend chapters, sections, or concepts and quizzes to review. Write the output in bullet points, and make it very concise and actionable.
        """
        
        # D. Call the API
        response = client.responses.create(
        model=deployment,
        input=[  # <--- CHANGED: 'messages' is now 'input'
            {"role": "system", "content": "You are an expert academic tutor."},
            {"role": "user", "content": user_prompt}
        ]
    )
        
        print("\n" + "=" * 50)
        print("✅ Personalized AI Recommendation:")
        print(response.output_text)
        print("=" * 50)
        
    finally:
        driver.close()

if __name__ == "__main__":
    generate_recommendation()
