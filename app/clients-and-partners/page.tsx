import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import SelectedUGCMajorWesternClients from "./_components/SelectedUGCMajorWesternClients"
import SelecteUGCMajoAsiaClients from "./_components/SelecteUGCMajoAsiaClients"
import SelecteUGCMajoAsiaPacificClients from "./_components/SelecteUGCMajoAsiaPacificClients"
import SelecteUGCMajorSuppliers from "./_components/SelecteUGCMajorSuppliers"
import SelecteUGCMajorPartners from "./_components/selected-partners"

const ClientAndPartnersPage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Global Clients <span className="text-secondary">& Partners</span>
            </Typography>

            <p className="text-base text-foreground">
              {`         Most of UGC Techs' projects have been in the U.S.A, China,
              Germany, France, Mexico, Nigeria, etc. Recent activities include
              inroads torapidly developing markets, such as that of Nigeria.`}
            </p>
          </section>
        </Container>
      </section>

      <SelectedUGCMajorWesternClients />

      <SelecteUGCMajoAsiaClients />

      <SelecteUGCMajoAsiaPacificClients />

      <SelecteUGCMajorSuppliers />

      <SelecteUGCMajorPartners />
    </div>
  )
}

export default ClientAndPartnersPage
