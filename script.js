function calculateBMI(){

    let age=document.getElementById("age").value;
    let height=document.getElementById("height").value;
    let weight=document.getElementById("weight").value;

    if(age=="" || height=="" || weight=="")
    {
        alert("Please fill all fields");
        return;
    }

    let h=height/100;

    let bmi=weight/(h*h);

    let status="";

    if(bmi<18.5)
    {
        status="Underweight";
    }
    else if(bmi<24.9)
    {
        status="Normal Weight";
    }
    else if(bmi<29.9)
    {
        status="Overweight";
    }
    else
    {
        status="Obese";
    }

    document.getElementById("result").innerHTML=
    "Your BMI = "+bmi.toFixed(2)+"<br>"+status;

}