import React from 'react'

const Banner = () => {
  return (
    <>
     <div className='container mx-auto'>
        <div className='flex'>
        <div>
    <p className='mt-20 ml-25'>1.0</p>
    <h1 className='absolute ml-0 mt-100 transform -rotate-90  text-3xl'>MY NAME IS ARIF</h1>
    </div>
<div className='ml-40 mt-60'>
<h1 className='text-5xl'>GET<span className='mx-10'>YOUR </span> <br/>

GREAT  <br/>
<span className='mx-15'>DESIGN</span>

</h1>
<div>
    <p>Hello, my name is Arif and<br/> I am front-end developer, im working via developer for years<br/> and i know all about design</p>
</div>
</div>
 <div className='mt-40 w-80 h-80 rounded-full'>
        <img src='/public/1685798644700.jpg'/>
    </div>
    </div>
   </div>
     
    
    
    
    </>
  )
}

export default Banner