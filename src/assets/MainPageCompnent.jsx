
const MainPageComponent = ({title , iconid , color ,hoverColor, text}) => {
  console.log("the color is" , color)
  console.log("the hover color is " , hoverColor)
  const classes = `
    group w-[200px] h-[400px] text-center p-6 rounded-xl
    ${color}
    transition-all duration-500 ease-in-out
    hover:opacity-100
    hover:${hoverColor}
    hover:scale-115 hover:z-10 hover:shadow-2xl
    flex flex-col items-center justify-center
    cursor-pointer
  `;
    return ( 

        <div class={classes}>
<p class="text-2xl font-medium text-black mb-2">{title}</p>
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-15 text-center">
  <path stroke-linecap="round" stroke-linejoin="round" d={iconid}/>
</svg>

<div class="h-3/4">
        <p class="mt-4 opacity-0 text-[15px] font-medium transition-all duration-500
        group-hover:text-[#e8e5f5] group-hover:opacity-100 ">{text}</p>

</div>
 </div>
     ); 
}
  
export default MainPageComponent;