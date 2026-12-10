import { Typography } from "@/components/ui/typography"
import React from "react"

const Section1 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Limited Licenses
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`Copyright 2010, UGC. All rights reserved. This Site, including all materials, is protected by worldwide copyright laws and treaty provisions whether or not a copyright notice is present on the materials. All text, images, graphics, animation, videos, music, sounds and other materials on this Site are subject to the copyrights and other intellectual property rights of UGC, its affiliated companies and its licensors. You agree to comply with all copyright laws worldwide in your use of this Site and to prevent any unauthorized copying of the materials. Except as expressly provided herein, UGC does not grant any express or implied right to you under any patents, trademarks or copyrights.`}
      </Typography>

      <Typography variant="p" className="mb-4 text-justify">
        {`Subject to your continued compliance with these Terms of Use, UGC grants you a non-exclusive, non-transferable, limited right to access, use, display and listen to this Site and the information, images, sounds and text ("materials") thereon. You agree not to interrupt or attempt to interrupt the operation of the Site in any way. You agree not to dispute UGC's claims of ownership or validity of its rights in the materials on this Site.`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`UGC authorizes you to view and download the materials at this Site only for your personal, non-commercial use. UGC may suspend or terminate this authorization at any time for any reason. This authorization is not a transfer of title in the materials and copies of the materials and is subject to the following restrictions:`}
      </Typography>

      <ol className="mt-4 list-decimal pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          You must retain, on all copies of the materials downloaded, all
          copyright and other proprietary notices contained in the materials;
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          You may not modify the materials in any way or reproduce or publicly
          display, perform, distribute, or otherwise use them for any public or
          commercial purpose;
        </Typography>

        <Typography variant="li" className="mb-4 text-justify">
          You must not transfer the materials to any other person unless you
          give them notice of, and they agree to accept, the obligations arising
          under these Terms of Use of use.
        </Typography>
      </ol>
    </div>
  )
}

export default Section1
