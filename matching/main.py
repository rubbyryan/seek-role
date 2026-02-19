from fastapi import FastAPI
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI()

def text_similarity(a, b):
    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([a, b])
    return cosine_similarity(vectors[0:1], vectors[1:2])[0][0]

@app.post("/match")
def weighted_match(data: dict):

    skill_score = text_similarity(
        data["job"]["skills"],
        data["profile"]["skills"]
    )

    exp_score = 1 if data["profile"]["experience"] >= data["job"]["experience"] else 0.5

    edu_score = text_similarity(
        data["job"]["education"],
        data["profile"]["education"]
    )

    location_score = 1 if data["job"]["location"] == data["profile"]["location"] else 0.5

    jobtype_score = 1 if data["job"]["jobType"] == data["profile"]["jobType"] else 0.5

    final_score = (
        skill_score * 0.40 +
        exp_score * 0.25 +
        edu_score * 0.15 +
        location_score * 0.10 +
        jobtype_score * 0.10
    ) * 100

    return {
        "match_score": round(final_score, 2),
        "classification":
            "Strong Match" if final_score >= 70 else
            "Good Match" if final_score >= 50 else
            "Weak Match"
    }

    
