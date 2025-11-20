var users = [
  {
    name: "Aarav Sharma",
    userOriginalImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Web Developer",
    description: "Aarav is a passionate MERN stack developer with 3+ years of experience."
  },
  {
    name: "Riya Verma",
    userOriginalImage: "https://plus.unsplash.com/premium_photo-1677368598706-4fa4f345d579?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "UI/UX Designer",
    description: "Riya creates beautiful and user-friendly interfaces for mobile and web apps."
  },
  {
    name: "Kunal Singh",
    userOriginalImage: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Data Analyst",
    description: "Kunal specializes in data visualization and business insights."
  },
  {
    name: "Pooja Patel",
    userOriginalImage: "https://plus.unsplash.com/premium_photo-1683121067971-bf3efce082b8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Digital Marketer",
    description: "Pooja helps brands grow through SEO, ads, and social media strategies."
  },
  {
    name: "Sameer Khan",
    userOriginalImage: "https://images.unsplash.com/photo-1559192823-e1d8e87def54?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Software Tester",
    description: "Sameer ensures high-quality applications by performing manual and automation testing."
  }
  
];

var sum='';

users.forEach(function(val){

    sum=sum+ `<div class="card">
            <img src="${val.userOriginalImage}" alt="">
            <h3>${val.name}</h3>
            <h4>${val.profession}</h4>
            <p>${val.description}</p>
        </div>`
    
        var main=document.querySelector("main")
        main.innerHTML=sum
        
   

})


