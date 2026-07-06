# BMI Calculator


This is a simple BMI Calculator developed using HTML, CSS, and JavaScript.

Users can enter:

- Age
- Gender
- Height (cm)
- Weight (kg)

The application calculates BMI and displays the health status.

---

## Technologies

- HTML
- CSS
- JavaScript
- Docker

---

## BMI Formula

BMI = Weight(kg) / Height(m)^2

---

## How to Run

Download the project.

Open index.html in any browser.

---

## Docker Commands

### Build Docker Image

docker build -t bmi-calculator .

### Check Images

docker images

### Run Container

docker run -d -p 8080:80 bmi-calculator

### View Running Containers

docker ps

### Stop Container

docker stop <container_id>

### Remove Container

docker rm <container_id>

### Remove Image

docker rmi bmi-calculator

---

## Git Commands

Initialize Repository

git init

Add Files

git add .

Commit

git commit -m "Initial BMI Calculator"

Connect GitHub

git remote add origin https://github.com/username/BMI-Calculator.git

Push

git push -u origin main

Clone Repository

git clone https://github.com/username/BMI-Calculator.git

Make Changes

(Change theme color/button)

Commit Changes

git add .

git commit -m "Updated theme color and button design"

Push Again

git push origin main