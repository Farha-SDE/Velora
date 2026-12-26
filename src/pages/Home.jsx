import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import Container from "../components/ui/Container";

function Home() {
  return (

    
    <div className="min-h-screen bg-slate-100 py-20">
      <Container>
        <div className="space-y-8">

          <h1 className="text-5xl font-bold">
            Welcome to Velora
          </h1>

          <Card className="max-w-lg space-y-5">

            <Input
              label="Search Products"
              placeholder="Search..."
            />

            <div className="flex gap-3">

              <Button>
                Shop Now
              </Button>

              <Button variant="secondary">
                Explore
              </Button>

              <Button variant="outline">
                Learn More
              </Button>

            </div>

          </Card>

        </div>
      </Container>
    </div>
  )
}

export default Home;