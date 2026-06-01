

document.addEventListener("DOMContentLoaded", function () {


  /* 1. EFECTO TYPEWRITER (letras que se escriben)
  Coge el texto del título, lo borra y lo va
  escribiendo letra a letra usando setInterval. */

  const titulo = document.querySelector(".introduccion h1, .introduccion h2");

  if (titulo) {
    const textoOriginal = titulo.textContent;
    titulo.textContent = "";
    let i = 0;

    const intervalo = setInterval(function () {
      titulo.textContent += textoOriginal[i];
      i++;
      if (i >= textoOriginal.length) {
        clearInterval(intervalo); // para cuando termina
      }
    }, 60); // cada 60ms aparece una letra
  }


  /* 2. ANIMACIONES AL CARGAR LA PÁGINA
  // Las tarjetas aparecen una a una con efecto fade-in
  // usando opacity y transform (translateY).

  */  
  const tarjetas = document.querySelectorAll(
    ".tarjeta, .tarjeta-personaje, .tarjeta-informacion, .item-episodio"
  );

  tarjetas.forEach(function (tarjeta, indice) {
    tarjeta.style.opacity = "0";
    tarjeta.style.transform = "translateY(30px)";
    tarjeta.style.transition = "opacity 0.5s ease, transform 0.5s ease";

    setTimeout(function () {
      tarjeta.style.opacity = "1";
      tarjeta.style.transform = "translateY(0)";
    }, indice * 200);
  });


  /* 3. EFECTOS AL PASAR EL RATÓN (HOVER)
  Las tarjetas se sobresaltan y cambian de color
  cuando el ratón pasa por encima. */

  tarjetas.forEach(function (tarjeta) {
    tarjeta.addEventListener("mouseover", function () {
      this.style.transform = "translateY(-8px) scale(1.02)";
      this.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
      this.style.backgroundColor = "#fff8e1";
      this.style.transition = "all 0.3s ease";
    });

    tarjeta.addEventListener("mouseout", function () {
      this.style.transform = "translateY(0) scale(1)";
      this.style.boxShadow = "none";
      this.style.backgroundColor = "#ffffff";
    });
  });

    /*4. BOTONES DE NAVEGACIÓN QUE CAMBIAN AL HOVER
    Los enlaces del menú crecen y cambian de color
    al pasar el ratón.*/

  const enlaces = document.querySelectorAll(".main-nav a");

  enlaces.forEach(function (enlace) {
    enlace.addEventListener("mouseover", function () {
      this.style.transform = "scale(1.15)";
      this.style.display = "inline-block";
      this.style.backgroundColor = "#e9971c";
      this.style.color = "#ffffff";
      this.style.transition = "all 0.3s ease";
      this.style.borderRadius = "4px";
    });

    enlace.addEventListener("mouseout", function () {
      this.style.transform = "scale(1)";
      this.style.backgroundColor = "";
      this.style.color = "rgb(233, 151, 28)";
    });
  });



  /*5. IMÁGENES QUE SE AMPLÍAN AL HACER CLIC
  Al hacer clic en cualquier imagen se oscurece la pagina
  y la imagen sale en grande
  en el centro. Se cierra haciendo clic fuera.*/

  const overlay = document.createElement("div");
  overlay.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(0,0,0,0.85);
    z-index: 9999;
    cursor: pointer;
    display: none;
    justify-content: center;
    align-items: center;
  `;

  const imgGrande = document.createElement("img");
  imgGrande.style.cssText = `
    max-width: 80%;
    max-height: 80vh;
    border: 4px solid white;
    border-radius: 8px;
    box-shadow: 0 0 40px rgba(0,0,0,0.8);
  `;

  overlay.appendChild(imgGrande);
  document.body.appendChild(overlay);

  const imagenes = document.querySelectorAll(
    ".tarjeta img, .tarjeta-personaje img, .foto-bn"
  );

  imagenes.forEach(function (img) {
    img.style.cursor = "pointer";
    img.style.transition = "opacity 0.2s ease";

    img.addEventListener("mouseover", function () {
      this.style.opacity = "0.85";
    });
    img.addEventListener("mouseout", function () {
      this.style.opacity = "1";
    });

    img.addEventListener("click", function () {
      imgGrande.src = this.src;
      overlay.style.display = "flex";
    });
  });

  overlay.addEventListener("click", function () {
    overlay.style.display = "none";
    imgGrande.src = "";
  });

}); 

