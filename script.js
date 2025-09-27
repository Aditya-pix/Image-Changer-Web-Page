function changeImage(imagePath){
    const displayImage=document.getElementById('displayImage')
    const imageContainer=document.getElementById('imageContainer')

    displayImage.style.opacity=0

    setTimeout(()=>{
        displayImage.src=imagePath
        displayImage.style.opacity=1
    },500)

    const images=imageContainer.getElementsByTagName('img')
    for(const image of images){
        image.classList.remove('selected')
    
        image.style.borderStyle="none"
    }
    
    const selectedImage=Array.from(images).find(image=> image.src.includes(imagePath))
    if(selectedImage){
        selectedImage.classList.add('selected')
        selectedImage.style.borderStyle="Solid"
    }
}