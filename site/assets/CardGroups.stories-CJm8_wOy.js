import{r as f,j as e}from"./iframe-jve9Pu0q.js";import{C as _}from"./CountDistribution-D0LG82Q-.js";import{a as v,A as b}from"./avatar-CVoBi2oh.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-BpoYZngg.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-zGPlc8C4.js";import"./useRenderElement-BHqAHJjv.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./useAnimationFrame-vrLphIRF.js";import"./useOnMount-BoXfpqZb.js";import"./useTransitionStatus-CiOv9yrS.js";import"./useTimeout-Dhkz-kFp.js";import"./formatErrorMessage-ChoxhDD1.js";function m({compact:i,children:n}){const r=f.useRef(null);return f.useLayoutEffect(()=>{const t=r.current;if(!i||!t)return;let a=[];const g=()=>{t.style.removeProperty("--pf-measured-card-height");const s=Math.max(0,...a.map(o=>o.getBoundingClientRect().height));s&&t.style.setProperty("--pf-measured-card-height",`${s}px`)},c=typeof ResizeObserver>"u"?void 0:new ResizeObserver(g),h=()=>{c?.disconnect(),a=t.children.length>1?Array.from(t.querySelectorAll(".pf-grid-representation__cards > :first-child")):[],g(),a.length>1&&c&&t.querySelectorAll(".pf-grid-representation__card > *").forEach(s=>c.observe(s))};h();const u=new MutationObserver(s=>{s.some(({target:o})=>o===t||o instanceof Element&&o.matches("section, .pf-grid-representation__cards, .pf-grid-representation__card"))&&h()});return u.observe(t,{subtree:!0,childList:!0}),()=>{u.disconnect(),c?.disconnect(),t.style.removeProperty("--pf-measured-card-height")}},[i]),e.jsx("div",{ref:r,className:"pf-grid-representation__groups",children:n})}m.__docgenInfo={description:"CSS equalizes rows within a grid. Stage sections each have their own grid.",methods:[],displayName:"CardGroups",props:{compact:{required:!0,tsType:{name:"boolean"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const{expect:d,waitFor:x,within:p}=__STORYBOOK_MODULE_TEST__,y=[{label:"In development",names:["Oat yogurt","Chilled fruit drink","Pea protein shake","Coffee creamer","Rice pudding","Granola"]},{label:"In review",names:["Barista blend"]}],q={title:"Components/Data Grid/Compact card groups",component:m,tags:["autodocs"],args:{compact:!0,children:null},parameters:{docs:{description:{component:"Project cards with a count distribution use a wider inset, a spaced legend and a smaller timestamp. The summary stays at the bottom even when a project has no description or avatar. Filtering, wrapping and resizing recalculate the shared height across all stage groups."}}}},l={render:({compact:i})=>e.jsx(m,{compact:i,children:y.map(({label:n,names:r})=>e.jsxs("section",{"aria-label":n,children:[e.jsxs("div",{className:"pf-grid-representation__group-heading",children:[e.jsx("span",{className:"pf-grid-representation__group-label",children:n}),e.jsx("span",{children:r.length})]}),e.jsx("div",{className:"pf-grid-representation__cards",children:r.map((t,a)=>e.jsxs("article",{className:"pf-grid-representation__card","data-density":i?"compact":"default",children:[e.jsx("div",{className:"pf-grid-representation__identity",children:e.jsx("div",{className:"pf-grid-representation__title",children:e.jsx("span",{className:"pf-grid-representation__title-text",children:t})})}),a>0&&e.jsx("p",{className:"pf-grid-representation__description",children:a===1?"A chilled fruit drink for the summer range, testing different blends and serving sizes for the first production run.":"A new formulation."}),e.jsxs("div",{className:"pf-grid-representation__summary",children:[e.jsx(_,{unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:a,tone:"purple"},{id:"recipes",label:"Recipes",count:1,tone:"teal"},{id:"goods",label:"Finished Goods",count:0,tone:"orange"}]}),e.jsxs("div",{className:"pf-grid-representation__meta",children:[a>0&&e.jsx(v,{size:"small",children:e.jsx(b,{children:"AP"})}),e.jsxs("span",{className:"pf-grid-representation__updated",children:[a+1," ",a===0?"item":"items"," · 11 Dec 2026, 18:30"]})]})]})]},t))})]},n))}),play:async({canvasElement:i})=>{const n=p(i).getAllByRole("article");await d(n).toHaveLength(7),await d(p(n[0]).getByText("1 item · 11 Dec 2026, 18:30")).toBeVisible(),await d(p(n[1]).getAllByRole("listitem")).toHaveLength(3),await x(()=>{const r=n.map(t=>t.getBoundingClientRect().height);d(Math.max(...r)-Math.min(...r)).toBeLessThan(1)})}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
                    <span className="pf-grid-representation__updated">
                      {index + 1} {index === 0 ? "item" : "items"} · 11 Dec
                      2026, 18:30
                    </span>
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
    await expect(within(cards[0]).getByText("1 item · 11 Dec 2026, 18:30")).toBeVisible();
    await expect(within(cards[1]).getAllByRole("listitem")).toHaveLength(3);
    await waitFor(() => {
      const heights = cards.map(card => card.getBoundingClientRect().height);
      expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1);
    });
  }
}`,...l.parameters?.docs?.source}}};const H=["MixedContent"];export{l as MixedContent,H as __namedExportsOrder,q as default};
