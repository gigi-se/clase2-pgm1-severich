
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x2A304A);
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);


const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;


const geometria = new THREE.PlaneGeometry(100, 100); 
const geometria2 = new THREE.TorusGeometry(20,20);
const geometria3 = new THREE.ConeGeometry(20,20);
const geometria4 = new THREE.SphereGeometry(30,30);

const material = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, wireframe: true });
const material2 = new THREE.MeshBasicMaterial({color: 0xFEFF00, wireframe: true});
const rectangulo = new THREE.Mesh(geometria, material);
const estrella1 = new THREE.Mesh(geometria2,material2);
const estrella2 = new THREE.Mesh(geometria2,material2);
const estrella3 = new THREE.Mesh(geometria3,material2);
const estrella4 = new THREE.Mesh(geometria3,material2);
const estrella5 = new THREE.Mesh(geometria3,material2);
const estrella6 = new THREE.Mesh(geometria3,material2);
const estrella7 = new THREE.Mesh(geometria3,material2);
const estrella8 = new THREE.Mesh(geometria3,material2);
const estrella9 = new THREE.Mesh(geometria3,material2);
const estrella10 = new THREE.Mesh(geometria3,material2);

const estrella11 = new THREE.Mesh(geometria4,material2);
const estrella12 = new THREE.Mesh(geometria4,material2);
const estrella13 = new THREE.Mesh(geometria4,material2);
const estrella14 = new THREE.Mesh(geometria4,material2);




escena.add(rectangulo);
escena.add(estrella1);
escena.add(estrella2);
escena.add(estrella3);
escena.add(estrella4);
escena.add(estrella5);
escena.add(estrella6);
escena.add(estrella7);
escena.add(estrella8);
escena.add(estrella9);
escena.add(estrella10);

escena.add(estrella11);
escena.add(estrella12);
escena.add(estrella13);
escena.add(estrella14);


estrella1.position.x = 350;
estrella2.position.x = -350;
estrella3.position.x = 200;
estrella4.position.x = -200;
estrella3.position.y = 150;
estrella4.position.y = 150;
estrella5.position.x = 200;
estrella6.position.x = -200;
estrella5.position.y = 150;
estrella6.position.y = 150;

estrella7.position.x = 200;
estrella8.position.x = -200;
estrella7.position.y = -150;
estrella8.position.y = -150;
estrella9.position.x = 200;
estrella10.position.x = -200;
estrella9.position.y = -150;
estrella10.position.y = -150;

estrella11.position.x = 450;
estrella11.position.y = 200;
estrella12.position.x = -450;
estrella12.position.y = -200;
estrella13.position.x = 450;
estrella13.position.y = -200;
estrella14.position.x = -450;
estrella14.position.y = 200;


function animacion() {
    requestAnimationFrame(animacion);
    rectangulo.rotation.z += 0.01;  
    estrella1.rotation.z -= 0.05;
    estrella2.rotation.z += 0.05;
    estrella3.rotation.z -= 0.05;
    estrella4.rotation.z += 0.05;
    estrella5.rotation.z += 0.05;
    estrella6.rotation.z -= 0.05;

    estrella7.rotation.z -= 0.05;
    estrella8.rotation.z += 0.05;
    estrella9.rotation.z += 0.05;
    estrella10.rotation.z -= 0.05;

    estrella11.rotation.x -= 0.03;
    estrella12.rotation.x += 0.03;
    estrella13.rotation.x += 0.03;
    estrella14.rotation.x -= 0.03;

    renderizador.render(escena, camara);
}

animacion();

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});