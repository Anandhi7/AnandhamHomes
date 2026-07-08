import Footer from '../../components/footer/Footer'
import Abouthero from '../../components/abouthero/Abouthero'
import Aboutdetails1 from '../../components/aboutdetails1/Aboutdetails1'
import Aboutdetails2 from '../../components/aboutdetails2/Aboutdetails2'
import Aboutdetails3 from '../../components/aboutdetails3/Aboutdetails3'



function About(){
    return(
        <>

<body className="bg-danger-subtle">
<Abouthero/>
<Aboutdetails1/>
<Aboutdetails2/>
<Aboutdetails3/>

<Footer/>
</body>


        </>
    )
}
export default About