import{r as g,j as e}from"./iframe-Cp_sHRq3.js";import{C as f}from"./CountDistribution-_4esGn7b.js";import{a as _,A as v}from"./avatar-CQ-7gYqJ.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-DmGN3ES4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-9vz6oHra.js";import"./useRenderElement-BLf1H7vI.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useOnMount-Co2MH6RN.js";import"./useTransitionStatus-CwLH58ti.js";import"./useTimeout-CDglJLiK.js";import"./formatErrorMessage-ChoxhDD1.js";function p({compact:s,children:n}){const r=g.useRef(null);return g.useLayoutEffect(()=>{const t=r.current;if(!s||!t)return;let a=[];const l=()=>{t.style.removeProperty("--pf-measured-card-height");const i=Math.max(0,...a.map(o=>o.getBoundingClientRect().height));i&&t.style.setProperty("--pf-measured-card-height",`${i}px`)},c=typeof ResizeObserver>"u"?void 0:new ResizeObserver(l),m=()=>{c?.disconnect(),a=t.children.length>1?Array.from(t.querySelectorAll(".pf-grid-representation__cards > :first-child")):[],l(),a.length>1&&c&&t.querySelectorAll(".pf-grid-representation__card > *").forEach(i=>c.observe(i))};m();const h=new MutationObserver(i=>{i.some(({target:o})=>o===t||o instanceof Element&&o.matches("section, .pf-grid-representation__cards, .pf-grid-representation__card"))&&m()});return h.observe(t,{subtree:!0,childList:!0}),()=>{h.disconnect(),c?.disconnect(),t.style.removeProperty("--pf-measured-card-height")}},[s]),e.jsx("div",{ref:r,className:"pf-grid-representation__groups",children:n})}p.__docgenInfo={description:"CSS equalizes rows within a grid. Stage sections each have their own grid.",methods:[],displayName:"CardGroups",props:{compact:{required:!0,tsType:{name:"boolean"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const{expect:u,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,y=[{label:"In development",names:["Oat yogurt","Chilled fruit drink","Pea protein shake","Coffee creamer","Rice pudding","Granola"]},{label:"In review",names:["Barista blend"]}],q={title:"Components/Data Grid/Compact card groups",component:p,tags:["autodocs"],args:{compact:!0,children:null},parameters:{docs:{description:{component:"Compact project cards share the height of the tallest visible card across rows and stage groups. The summary sits at the bottom, including when a project has no description or avatar. Filtering, wrapping and resizing recalculate the height."}}}},d={render:({compact:s})=>e.jsx(p,{compact:s,children:y.map(({label:n,names:r})=>e.jsxs("section",{"aria-label":n,children:[e.jsxs("div",{className:"pf-grid-representation__group-heading",children:[e.jsx("span",{className:"pf-grid-representation__group-label",children:n}),e.jsx("span",{children:r.length})]}),e.jsx("div",{className:"pf-grid-representation__cards",children:r.map((t,a)=>e.jsxs("article",{className:"pf-grid-representation__card","data-density":s?"compact":"default",children:[e.jsx("div",{className:"pf-grid-representation__identity",children:e.jsx("div",{className:"pf-grid-representation__title",children:e.jsx("span",{className:"pf-grid-representation__title-text",children:t})})}),a>0&&e.jsx("p",{className:"pf-grid-representation__description",children:a===1?"A chilled fruit drink for the summer range, testing different blends and serving sizes for the first production run.":"A new formulation."}),e.jsxs("div",{className:"pf-grid-representation__summary",children:[e.jsx(f,{unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:a,tone:"purple"},{id:"recipes",label:"Recipes",count:1,tone:"teal"},{id:"goods",label:"Finished Goods",count:0,tone:"orange"}]}),e.jsxs("div",{className:"pf-grid-representation__meta",children:[a>0&&e.jsx(_,{size:"small",children:e.jsx(v,{children:"AP"})}),e.jsx("span",{children:"Updated 11 Dec"})]})]})]},t))})]},n))}),play:async({canvasElement:s})=>{const n=x(s).getAllByRole("article");await u(n).toHaveLength(7),await b(()=>{const r=n.map(t=>t.getBoundingClientRect().height);u(Math.max(...r)-Math.min(...r)).toBeLessThan(1)})}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: ({
    compact
  }) => <CardGroups compact={compact}>
      {stages.map(({
      label,
      names
    }) => <section key={label} aria-label={label}>
          <div className="pf-grid-representation__group-heading">
            <span className="pf-grid-representation__group-label">{label}</span>
            <span>{names.length}</span>
          </div>
          <div className="pf-grid-representation__cards">
            {names.map((name, index) => <article key={name} className="pf-grid-representation__card" data-density={compact ? "compact" : "default"}>
                <div className="pf-grid-representation__identity">
                  <div className="pf-grid-representation__title">
                    <span className="pf-grid-representation__title-text">
                      {name}
                    </span>
                  </div>
                </div>
                {index > 0 && <p className="pf-grid-representation__description">
                    {index === 1 ? "A chilled fruit drink for the summer range, testing different blends and serving sizes for the first production run." : "A new formulation."}
                  </p>}
                <div className="pf-grid-representation__summary">
                  <CountDistribution unavailableLabel="Unavailable" metrics={[{
              id: "concepts",
              label: "Concepts",
              count: index,
              tone: "purple"
            }, {
              id: "recipes",
              label: "Recipes",
              count: 1,
              tone: "teal"
            }, {
              id: "goods",
              label: "Finished Goods",
              count: 0,
              tone: "orange"
            }]} />
                  <div className="pf-grid-representation__meta">
                    {index > 0 && <Avatar size="small">
                        <AvatarFallback>AP</AvatarFallback>
                      </Avatar>}
                    <span>Updated 11 Dec</span>
                  </div>
                </div>
              </article>)}
          </div>
        </section>)}
    </CardGroups>,
  play: async ({
    canvasElement
  }) => {
    const cards = within(canvasElement).getAllByRole("article");
    await expect(cards).toHaveLength(7);
    await waitFor(() => {
      const heights = cards.map(card => card.getBoundingClientRect().height);
      expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1);
    });
  }
}`,...d.parameters?.docs?.source}}};const U=["MixedContent"];export{d as MixedContent,U as __namedExportsOrder,q as default};
