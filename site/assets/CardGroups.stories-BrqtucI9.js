import{r as g,j as e}from"./iframe-DYGtioNv.js";import{C as f}from"./CountDistribution-BzR6RdoI.js";import{a as _,A as v}from"./avatar-CywinYHG.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-BrGHsVLT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-BUMYDJVS.js";import"./useRenderElement-DR3yhRnt.js";import"./useTimeout-Do_ZeejS.js";import"./useOnMount-B-3VP2wt.js";import"./formatErrorMessage-ChoxhDD1.js";function l({compact:s,children:t}){const a=g.useRef(null);return g.useLayoutEffect(()=>{const n=a.current;if(!s||!n)return;let r=[];const p=()=>{n.style.removeProperty("--pf-measured-card-height");const i=Math.max(0,...r.map(o=>o.getBoundingClientRect().height));i&&n.style.setProperty("--pf-measured-card-height",`${i}px`)},c=typeof ResizeObserver>"u"?void 0:new ResizeObserver(p),m=()=>{c?.disconnect(),r=n.children.length>1?Array.from(n.querySelectorAll(".pf-grid-representation__cards > :first-child")):[],p(),r.length>1&&c&&n.querySelectorAll(".pf-grid-representation__card > *").forEach(i=>c.observe(i))};m();const h=new MutationObserver(i=>{i.some(({target:o})=>o===n||o instanceof Element&&o.matches("section, .pf-grid-representation__cards, .pf-grid-representation__card"))&&m()});return h.observe(n,{subtree:!0,childList:!0}),()=>{h.disconnect(),c?.disconnect(),n.style.removeProperty("--pf-measured-card-height")}},[s]),e.jsx("div",{ref:a,className:"pf-grid-representation__groups",children:t})}l.__docgenInfo={description:"CSS equalizes rows within a grid. Stage sections each have their own grid.",methods:[],displayName:"CardGroups",props:{compact:{required:!0,tsType:{name:"boolean"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const{expect:u,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,y=[{label:"In development",names:["Oat yogurt","Chilled fruit drink","Pea protein shake","Coffee creamer","Rice pudding","Granola"]},{label:"In review",names:["Barista blend"]}],F={title:"Components/Data Grid/Compact card groups",component:l,tags:["autodocs"],args:{compact:!0,children:null},parameters:{docs:{description:{component:"Compact project cards share the height of the tallest visible card across rows and stage groups. The summary sits at the bottom, including when a project has no description or avatar. Filtering, wrapping and resizing recalculate the height."}}}},d={render:({compact:s})=>e.jsx(l,{compact:s,children:y.map(({label:t,names:a})=>e.jsxs("section",{"aria-label":t,children:[e.jsxs("div",{className:"pf-grid-representation__group-heading",children:[e.jsx("span",{className:"pf-grid-representation__group-label",children:t}),e.jsx("span",{children:a.length})]}),e.jsx("div",{className:"pf-grid-representation__cards",children:a.map((n,r)=>e.jsxs("article",{className:"pf-grid-representation__card","data-density":s?"compact":"default",children:[e.jsx("div",{className:"pf-grid-representation__identity",children:e.jsx("div",{className:"pf-grid-representation__title",children:e.jsx("span",{className:"pf-grid-representation__title-text",children:n})})}),r>0&&e.jsx("p",{className:"pf-grid-representation__description",children:r===1?"A chilled fruit drink for the summer range, testing different blends and serving sizes for the first production run.":"A new formulation."}),e.jsxs("div",{className:"pf-grid-representation__summary",children:[e.jsx(f,{unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:r,tone:"purple"},{id:"recipes",label:"Recipes",count:1,tone:"teal"},{id:"goods",label:"Finished Goods",count:0,tone:"orange"}]}),e.jsxs("div",{className:"pf-grid-representation__meta",children:[r>0&&e.jsx(_,{size:"small",children:e.jsx(v,{children:"AP"})}),e.jsx("span",{children:"Updated 11 Dec"})]})]})]},n))})]},t))}),play:async({canvasElement:s})=>{const t=x(s).getAllByRole("article");await u(t).toHaveLength(7),await b(()=>{const a=t.map(n=>n.getBoundingClientRect().height);u(Math.max(...a)-Math.min(...a)).toBeLessThan(1)})}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const G=["MixedContent"];export{d as MixedContent,G as __namedExportsOrder,F as default};
