import React from 'react'

const Card = () => {


  const handleThemeChange =() => {
    const currentTheme = document.documentElement.classList.contains("dark") ? "light" : "dark"
    document.documentElement.classList.toggle("dark")
    localStorage.setItem("theme",currentTheme)
  }

  return (
    <div className="w-full rounded-2xl min-h-100 bg-neutral-100 bg-[radial-gradient(var(--color-neutral-200)_1px,transparent_1px))] 
    dark:bg-[radial-gradient(var(--color-neutral-700)_1px,transparent_1px))]
    [background-size:10px_10px] p-8 flex flex-col items-center justify-center group dark:bg-neutral-800 transition-all duration-200">
     
      <h2 className="text-2xl font-bold mt-8 mb-2 tracking-tight text-neutral-800 text-shadow-sm text-shadow-neutral-300 dark:text-neutral-100 dark:text-shadow-neutral-600">Easily modify scale with Tailwind
      </h2>

      <p className="max-w-sm mx-auto text-center mb-8 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400">Hover over the image below to see a smooth 3D transformation effect. The card rotates and scales using CSS transforms and Tailwind's built-in classes.</p>
      <div className="size-60 rounded-lg bg-neutral-100
      dark:bg-neutral-800 dark:border-neutral-600 group-hover:bg-neutral-200 border border-neutral-200 
      dark:group-hover:bg-neutral-700 group-hover:border-neutral-300
      dark:group-hover:border-neutral-600 bg-[radial-gradient(var(--color-neutral-300)_1px,transparent_1px))] 
      dark:bg-[radial-gradient(var(--color-neutral-600)_1px,transparent_1px))][background-size:10px_10px] shadow-2xl relative perspective-distant transition-all duration-200">
      <img src="https://plus.unsplash.com/premium_photo-1658527049634-15142565537a?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="h-full w-full object-cover object-top transform rounded-2xl rotate-x-30 rotate-z-30 -rotate-y-30 translate-z-20 transition-transform duration-400  ease-in-out group-hover:rotate-x-0 group-hover:rotate-z-0 group-hover:rotate-y-0 group-hover:scale-85" alt="avatar"></img>
      </div>
      <button onClick={handleThemeChange} className="px-3.5 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-800 dark:text-white text-sm border border-neutral-200 text-black mt-6 cursor-pointer shadow-sm">Switch Theme</button>
    </div>
  )
}

export default Card