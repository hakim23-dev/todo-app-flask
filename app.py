from flask import Flask,render_template,request,redirect,flash,url_for

app=Flask(__name__)

app.config["SECRET_KEY"]='b7930c73f34d555fbb26c4b5c224fb46a3b379feb3eead2925e8b3bd4817deda'

tasks = [
            {"id": 1, "title": "Acheter du pain", "done": False},
            {"id": 2, "title": "Réviser Flask", "done": True},
    ]

@app.route("/")
def index():
    return render_template("index.html",tasks=tasks)

@app.route("/add",methods=["POST"])
def add():
    if request.method=="POST":
        title=request.form.get("title","").strip()
        if not title:
            flash("le titre ne doit pas etre vide")
            return redirect(url_for("index"))
        else:
            max_id = max(task["id"] for task in tasks)
            new_id = max_id + 1
            new_task={"id":int(new_id),"title":title,"done":False}
            tasks.append(new_task)
            return redirect("/")

@app.route("/done/<int:task_id>")
def update_task(task_id):
    task={}
    for task in tasks:
        if task_id==task["id"]:
            # task=task
            task["done"]=True
            return redirect("/")
        else:
            flash("Task not found")
            return redirect("/")

@app.route("/delete/<int:task_id>")
def delete_task(task_id):
    for task in tasks:
        if task_id==task["id"]:
            task_index=tasks.index(task)
            tasks.pop(task_index)
            return redirect("/")
        else:
            flash("Task not found")
            return redirect("/")

if __name__=="__main__":
    app.run(debug=True)