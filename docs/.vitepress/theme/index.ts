// .vitepress/theme/index.ts
import { defineComponent, h, ref } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { Blobatar } from "@blobatar/vue";
import { happy, idle, surprised } from 'blobatar/expression'
import 'blobatar/motion.css'
import 'blobatar/gaze.css'
import './style.css'
import {useGaze} from "@blobatar/vue/gaze";

const HeroBlobatar = defineComponent({
    setup() {
        const heroRef = ref(null)
        const currentExpression = ref(idle)

        useGaze(heroRef, {
            travel: 3,
            target: 'pointer',
        })

        return () =>
            h(Blobatar, {
                ref: heroRef,
                name: 'Evolinox',
                class: 'vp-blobatar-hero',
                animate: 'always',
                expression: currentExpression.value,
                onMouseenter: () => {
                    currentExpression.value = happy
                },
                onMouseleave: () => {
                    currentExpression.value = idle
                },
                onClick: () => {
                    currentExpression.value = surprised
                },
            })
    },
})

export default {
    extends: DefaultTheme,
    Layout() {
        return h(DefaultTheme.Layout, null, {
            'nav-bar-title-before': () =>
                h(Blobatar, {
                    name: 'Evolinox',
                    class: 'vp-blobatar-logo',
                    animate: 'hover',
                }),
            'home-hero-image': () => h(HeroBlobatar),
        })
    },
}