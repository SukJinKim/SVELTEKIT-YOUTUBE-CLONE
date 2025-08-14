<script lang="ts">
    let showMore = false;
</script>

<div
    class:h-fit={showMore}
    class:h-[105px]={!showMore}
    class="bg-gray-200 mb-5 group relative overflow-hidden text-sm rounded-lg hover:bg-gray-300 p-3"
>
    <div class="font-medium mb-2">
        <span>10,000 views . 20-11-20</span>
        <p class="mb-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum,
            necessitatibus et? Quidem quasi qui iure eveniet porro minima cum,
            autem explicabo, odit natus obcaecati a. Iusto tempore accusamus,
            reprehenderit nam perferendis rem blanditiis, nihil illum
            repudiandae sunt minus corrupti ut cupiditate asperiores soluta
            maiores quod placeat aliquam provident eos consequatur itaque.
            Impedit ad repellendus sed delectus? Quod exercitationem sunt ut!
            Magnam, voluptatem! Facilis maiores error exercitationem enim illum
            pariatur necessitatibus aliquam ipsa corporis odit ipsam odio nulla,
            delectus provident incidunt deserunt harum. Voluptates, modi animi!
            Quidem nulla placeat distinctio corrupti esse tempore non illum odit
            ratione, beatae enim accusantium eligendi, consequatur iure dicta
            atque voluptate nihil cumque voluptatem. Pariatur voluptates quidem
            adipisci culpa atque, libero maxime voluptate doloribus aut ipsa
            vero molestiae facere nulla aliquid dolores delectus maiores unde
            deserunt quis et cumque! Corporis reiciendis beatae, ipsa qui
            consequuntur cumque libero aut ad optio reprehenderit ex illum est
            necessitatibus error alias repellat obcaecati nobis blanditiis!
            Laborum fuga quod cum vel eligendi itaque dicta voluptates,
            voluptate quae impedit ea excepturi perferendis aspernatur ex beatae
            dolor odio exercitationem quisquam at dignissimos eius. Quae autem
            ratione saepe culpa consequatur adipisci harum, enim corrupti. Sed
            reprehenderit hic tenetur sunt quis veniam inventore perferendis cum
            natus dolore, rerum animi asperiores, harum in aliquid eaque?
            Ratione numquam officiis non quo illum assumenda quidem eveniet modi
            vero labore quisquam pariatur, tenetur amet et hic temporibus
            voluptatum unde molestiae sequi dolor dicta fugiat? Aperiam vitae
            sequi animi iste doloribus fugit architecto pariatur facere esse,
            iure at optio suscipit aliquid cum aut! Provident animi dignissimos
            earum vel recusandae nulla tenetur eum quaerat culpa sed. Culpa
            libero saepe debitis magnam ab eaque cupiditate explicabo nostrum,
            delectus esse mollitia fugit, vero repellendus non iusto in? Placeat
            autem neque nulla fugit ut ipsa quam in reiciendis qui expedita
            deserunt magnam delectus, eum reprehenderit iure voluptate
            asperiores odit? At amet dolores nihil dolorem quos ratione illo
            perspiciatis ad culpa! Voluptate, nemo tenetur esse deleniti
            molestias rem saepe illo, voluptatibus laborum placeat possimus, nam
            necessitatibus minus. Doloribus id modi iste reiciendis, alias est.
            Odio, praesentium animi consequuntur iste voluptatibus doloribus
            labore vero sequi, inventore molestiae quibusdam nisi ducimus,
            incidunt at velit veniam quis officia ratione natus! Voluptatum
            vitae esse possimus quae voluptatem labore molestias quaerat atque
            vero maiores necessitatibus nihil blanditiis reiciendis porro magni
            reprehenderit ratione architecto quidem quisquam nulla, ipsa harum
            veniam optio? Modi at autem est recusandae quae similique
            reprehenderit voluptas facere voluptatum pariatur ratione,
            distinctio nesciunt quos earum eveniet dolore amet? Nesciunt
            asperiores inventore maxime iusto ut, odio suscipit officia harum
            quo ducimus laudantium accusantium sapiente, eaque eos, corrupti
            voluptatum itaque deleniti? In similique quae nam libero consectetur
            ad, saepe modi maiores architecto assumenda harum obcaecati!
            Assumenda, suscipit quod temporibus voluptatibus deserunt animi
            corrupti ipsam ea autem facere natus fuga ducimus incidunt modi
            architecto minima quis! Fugiat excepturi, voluptas esse ex deserunt
            inventore ea maiores quidem laudantium dolores, unde obcaecati,
            veritatis corporis nihil quod facilis! Fugiat, dolore tempora!
            Explicabo amet voluptas aperiam iusto maiores tenetur quos, veniam
            ex harum enim illum!
        </p>
        <button
            on:click={() => {
                showMore = !showMore;
            }}
            class="absolute bottom-1 group-hover:bg-gray-300 right-1 bg-gray-200 font-medium p-1 capitalize"
            >show {showMore ? "less" : "more"}</button
        >
    </div>
</div>
