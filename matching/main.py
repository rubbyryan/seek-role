from fastapi import FastAPI
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI()

@app.post("/match")
def match(data: dict):
    job_text = data["job"]
    profile_text = data["profile"]

    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([job_text, profile_text])

    similarity = cosine_similarity(vectors[0:1], vectors[1:2])[0][0]
    score = round(similarity * 100, 2)

    return {
        "match_score": score,
        "classification":
            "Strong Match" if score >= 70 else
            "Good Match" if score >= 50 else
            "Weak Match"
    }
