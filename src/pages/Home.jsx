import Button from "../components/ui/Button";
function Home(){
    return(
        <div className="min-h-screen bg-slate-950 text-white flex item-center justify-center">
<h1 className="text-6xl font-bold">
    Welcome to Velora
</h1>

<Button>Shop Now</Button>
<Button variant= "secondary">Explore</Button>
<Button variant= "outline"> Learn More</Button>
<Button variant= "danger"> Delete </Button>
        </div>
  
    )
    
  
}
export default Home; 