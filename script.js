function toggleMode() {
    const html = document.documentElement
    html.classList.toggle('light')

    const img = document.querySelector("#profile img") // seletor do css

    if ( html.classList.contains('light')) {


    img.setAttribute('src', 'assets/avatar-light.jpeg')

    } else {

    img.setAttribute('src', 'assets/avatar-dark.jpeg')
    }



  

  


}