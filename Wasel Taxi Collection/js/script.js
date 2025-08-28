document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');

  toggle.addEventListener('click', function () {
    menu.classList.toggle('active');
  });
});





let slideIndex = 0;
showSlides();

function showSlides() {
  const slides = document.getElementsByClassName("mySlides");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 4000);
}






document.documentElement.style.overflowX = 'hidden';
document.body.style.overflowX = 'hidden';
const contentMap = {
  "Maidan": {
    title: "Maidan Arfat",
    image: "images/Maidan-Arfat.webp",
    description: `Maidan Arfat taxi service is a specialized transportation service for Hajj and Umrah <br>
        pilgrims, providing transportation to and from the Maidan Arfat area during the Hajj<br> season. The fare 
        for this service can vary depending on the distance traveled and the type <br> of vehicle used. It is recommended 
        to book in advance and compare prices from different<br> companies to ensure a fair price. <br><br>
        Hajj taxi prices vary depending on the distance traveled, the size of the vehicle, and the level of comfort 
        provided. It is important to do research and compare prices from different companies before making a decision.<br><br>
        Umrah taxi prices also vary depending on the distance traveled, the size of the vehicle, and the level of 
        comfort provided. It is important to research and compare prices from different companies before making a decision.`
  },
  "Khyber": {
    title: "Khyber",
    image: "images/Khayber.webp",
    description: `Khyber taxi service is a specialized transportation service for Hajj and Umrah pilgrims,<br> providing transportation to and from the Khyber area during the Hajj and Umrah season. The fare for this service can vary depending on the distance traveled and the type of vehicle used. It is recommended to book in advance and compare prices from different companies to ensure a fair price.
Hajj taxi services are a convenient and comfortable way for Hajj pilgrims to travel to and from the holy cities of Mecca and Medina. These services are available at airports, hotels, and designated taxi stands, and can be booked in advance or on the spot, depending on availability.
Hajj taxi prices vary depending on the distance traveled, the size of the vehicle, and the level of comfort provided. It is important to do research and compare prices from different companies before making a decision.
Similarly, Umrah taxi services provide transportation for Umrah pilgrims from their home country to Jeddah or Medina and then on to Mecca. They also offer transportation from Mecca to Medina and back, as well as to the airport for the return trip home.

 `
  },
  "Makkah": {
    title: "Makkah ziara",
    image: "images/Makkah-ziarah.webp",
    description: `Welcome to Harmain Taxi, your trusted provider of Makkah Taxi Service. We offer safe, reliable, and efficient transportation to all our customers. Whether you need to travel from Makkah to Madinah or just within Makkah, including to Masjid Ayesha Miqat, we have you covered. Our fleet of vehicles is regularly maintained and features a variety of options to suit your needs. Our experienced drivers are familiar with the Makkah-Madinah route and ensure you arrive at your destination on time and comfortably. We also offer transparent and competitive Makkah to Madinah taxi fare. Safety is our top priority, all vehicles are equipped with GPS tracking and our drivers go through thorough background checks. Book your Makkah
                 Taxi Service with ease through our website, call or mobile app. Thanks for choosing Harmain Taxi for your transportation needs in Makkah.`
  },
  "Jab e nor": {
    title: "Jabal-e-Noor",
    image: "images/Jab-nor.webp",
    description: `Jab e Noor Taxi Service is a reliable and professional transportation company based in Harmain. With a fleet of well-maintained vehicles, we offer a wide range of services to meet all your transportation needs. Whether you’re in need of a quick airport pickup or a leisurely tour around the city, our experienced drivers will ensure that you reach your destination safely and on time.
We pride ourselves on our punctuality, friendly customer service, and competitive rates`
  },
  "Wadi e Jin": {
    title: "Wadi-e-Jinn",
    image: "images/Wadie-Jin.webp",
    description: `Welcome to Harmain Taxi, your go-to provider for taxi services in the Wadi e Jin region. We offer airport transfers, corporate transportation and sightseeing tours with a fleet of well-maintained vehicles. Our experienced drivers are familiar with the area and ensure you arrive at your destination on time and comfortably. Safety is our top priority, all vehicles are equipped with GPS tracking and our drivers go through thorough background checks. Book a taxi with us easily through our website, by call or mobile app. Thanks for choosing Harmain Taxi for your transportation needs in Wadi e Jin`
  },
  "Taif": {
    title: "Taif",
    image: "images/taif.webp",
    description: `Welcome to Harmain Taxi, your trusted provider of taxi services in Taif. Our company is dedicated to providing safe, reliable and efficient transportation to all our customers. We offer a wide range of services, including airport transfers, corporate transportation, and Taif Ziyarat tours. Our fleet of vehicles is regularly maintained and features a variety of options to suit your needs. Our team of experienced drivers is familiar with the Taif area and will ensure that you arrive at your destination on time and in comfort. Whether you’re traveling for business or pleasure, we are committed to providing you with the best possible service. Book your Taif Taxi Service easily through our website, call or mobile app. Thank you for choosing Harmain Taxi for your transportation needs in Taif`
  },
  "Gare Hirea": {
    title: "Ghar-e-Hira",
    image: "images/Gare-Hirea.webp",
    description: `Welcome to Harmain Taxi, your go-to provider for Gar e Hira taxi services. Our company is dedicated to providing safe, reliable and efficient transportation to all of our customers. We offer a wide range of services including airport transfers, corporate transportation, and sightseeing tours. Our fleet of vehicles is well-maintained and features a variety of options to suit your needs, including sedans, SUVs, and minivans. Our team of experienced drivers are familiar with the Gar e Hira area and will ensure that you arrive at your destination on time and in comfort. Safety is our top priority, all vehicles are equipped with GPS tracking and our drivers go through thorough background checks. Book a taxi with us easily through our website, by call or mobile app. Thanks for choosing Harmain Taxi for your transportation needs in Gar e Hira.`
  },
  "Gare sor": {
    title: "Ghar-e-Thawr",
    image: "images/Gare-sor.webp",
    description: `Welcome to Harmain Taxi, your premier provider of Gar e Sor taxi services. Our company is dedicated to providing safe, reliable, and efficient transportation to all of our customers. We offer a wide range of services including airport transfers, corporate transportation, and sightseeing tours. Our fleet of vehicles is well-maintained and features a variety of options to suit your needs, including sedans, SUVs, and minivans. Our team of experienced drivers are familiar with the Gar e Sor area and will ensure that you arrive at your destination on time and in comfort. Safety is our top priority, all vehicles are equipped with GPS tracking and our drivers go through thorough background checks. Book a taxi with us easily through our website, by call or mobile app. Thanks for choosing Harmain Taxi for your transportation needs in Gar e Sor.`
  }
};

const buttons = document.querySelectorAll('.button-group button');
const image = document.querySelector('.slide-content img');
const title = document.querySelector('.text-content h2');
const paragraph = document.querySelector('.text-content p');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const key = button.textContent.trim();
    const content = contentMap[key];
    if (!content) return;

    image.src = content.image;
    image.alt = content.title;
    title.textContent = content.title;
    paragraph.innerHTML = content.description;


    paragraph.style.maxHeight = "300px";
    paragraph.style.overflowY = "auto";
  });
});






const vehicles = {
  sedan: {
    title: "Sedan Car",
    img: "images/camey-removebg-preview.png",
    services: [
      "Madina Airport to hotels",
      "Madina hotel to Airport",
      "Madina ziarah",
      "Makkah to Madina",
      "Makkah ziarah",
      "Makkah to Jeddah",
      "Jeddah to Makkah",
      "Madina to Badr ziarah"
    ]
  },
  gmc: {
    title: "GMC",
    img: "images/RAV4-removebg-preview.png",
    services: [
      "Madina Airport to hotels",
      "Madina hotel to Airport",
      "Madina ziarah",
      "Makkah to Madina",
      "Makkah ziarah",
      "Makkah to Jeddah",
      "Jeddah to Makkah",
      "Madina to Badr ziarah"
    ]
  },
  h1: {
    title: "Vehicle H1 7 Seater",
    img: "images/van-l-removebg-preview.png",
    services: [
      "Madina Airport to hotels",
      "Madina hotel to Airport",
      "Madina ziarah",
      "Makkah to Madina",
      "Makkah ziarah",
      "Makkah to Jeddah",
      "Jeddah to Makkah",
      "Madina to Badr ziarah"
    ]
  },
  hiace: {
    title: "Hiace",
    img: "images/van-r-removebg-preview.png",
    services: [
      "Madina Airport to hotels",
      "Madina hotel to Airport",
      "Madina ziarah",
      "Makkah to Madina",
      "Makkah ziarah",
      "Makkah to Jeddah",
      "Jeddah to Makkah",
      "Madina to Badr ziarah"
    ]
  },
  coaster: {
    title: "Coaster 24 Seater",
    img: "images/bus-removebg-preview.png",
    services: [
      " Madina Airport to hotel",
      "Madina hotel to Airport",
      "Wadi jin",
      "Taif ziara",
      "Madina ziara",
      "Madina to Makkah",
      "Jeddah to Madina",
      "Makkah to Madina",
      "Makkah ziara",
      "Makkah to Jeddah",
      "Jeddah to Makkah",
      "Badr ziara"
    ]
  }
};

function changeVehicle(type) {
  const vehicle = vehicles[type];

  document.getElementById('vehicle-title').textContent = vehicle.title;
  document.getElementById('vehicle-img').src = vehicle.img;

  const ul = document.getElementById('vehicle-list');
  ul.innerHTML = "";
  vehicle.services.forEach(service => {
    const li = document.createElement('li');
    li.textContent = service;
    ul.appendChild(li);
  });


  document.querySelectorAll('.d1d1 button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}






window.onload = function () {
  const feedbacks = document.querySelectorAll(".feedback");
  const heading = document.getElementById("feedback-heading");

  let current = 0;

  function showFeedback(index) {
    feedbacks.forEach((fb, i) => {
      fb.classList.remove("active");
      if (i === index) {
        fb.classList.add("active");
      }
    });


    heading.classList.remove("slide-animate");
    void heading.offsetWidth;
    heading.classList.add("slide-animate");
  }

  function nextFeedback() {
    current = (current + 1) % feedbacks.length;
    showFeedback(current);
  }

  showFeedback(current);
  setInterval(nextFeedback, 5000);
};


