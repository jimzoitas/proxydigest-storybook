import{j as e}from"./iframe-CS3kSfm4.js";import{C as d}from"./CountDistribution-DpalMtkS.js";import{C as p,a as m}from"./CardGroups-Czmf3s3c.js";import{d as g}from"./defaultAvatar-C7IL30n0.js";import{A as h,a as u}from"./avatar-DHGrqVdK.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-C0C7Y4zG.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./icon-Cat6nw_U.js";import"./cn-M6QGW1UD.js";import"./image-DxA91kvn.js";import"./createLucideIcon-BkL0hUNu.js";import"./AvatarFallback-DLnzO9NU.js";import"./useRenderElement-9gsvmruX.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./useTransitionStatus--zUaM00B.js";import"./useTimeout-Ctqf9_Zz.js";import"./formatErrorMessage-ChoxhDD1.js";const{expect:s,waitFor:_,within:c}=__STORYBOOK_MODULE_TEST__,f=[{label:"In development",names:["Oat yogurt","Chilled fruit drink","Pea protein shake","Coffee creamer","Rice pudding","Granola"]},{label:"In review",names:["Barista blend"]}],z={title:"Components/Data Grid/Compact card groups",component:p,tags:["autodocs"],args:{compact:!0,children:null},parameters:{docs:{description:{component:"Project cards with a count distribution use a wider inset, a spaced legend and a smaller timestamp. The summary stays at the bottom even when a project has no description or avatar. Filtering, wrapping and resizing recalculate the shared height across all stage groups."}}}},l={render:({compact:n})=>e.jsx(p,{compact:n,children:f.map(({label:a,names:t})=>e.jsxs("section",{"aria-label":a,children:[e.jsxs("div",{className:"pf-grid-representation__group-heading",children:[e.jsx("span",{className:"pf-grid-representation__group-label",children:a}),e.jsx("span",{children:t.length})]}),e.jsx("div",{className:"pf-grid-representation__cards",children:t.map((r,i)=>e.jsxs("article",{className:"pf-grid-representation__card","data-density":n?"compact":"default",children:[e.jsx("div",{className:"pf-grid-representation__identity",children:e.jsx("div",{className:"pf-grid-representation__title",children:e.jsx("span",{className:"pf-grid-representation__title-text",children:r})})}),i>0&&e.jsx("p",{className:"pf-grid-representation__description",children:i===1?"A chilled fruit drink for the summer range, testing different blends and serving sizes for the first production run.":"A new formulation."}),e.jsxs("div",{className:"pf-grid-representation__summary",children:[e.jsx(d,{unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:i,tone:"purple"},{id:"recipes",label:"Recipes",count:1,tone:"teal"},{id:"goods",label:"Finished Goods",count:0,tone:"orange"}]}),e.jsxs("div",{className:"pf-grid-representation__meta",children:[i>0&&e.jsx(h,{size:"small",children:e.jsx(u,{children:"AP"})}),e.jsxs("span",{className:"pf-grid-representation__updated",children:[i+1," ",i===0?"item":"items"," · 11 Dec 2026, 18:30"]})]})]})]},r))})]},a))}),play:async({canvasElement:n})=>{const a=c(n).getAllByRole("article");await s(a).toHaveLength(7),await s(c(a[0]).getByText("1 item · 11 Dec 2026, 18:30")).toBeVisible(),await s(c(a[1]).getAllByRole("listitem")).toHaveLength(3),await _(()=>{const t=a.map(r=>r.getBoundingClientRect().height);s(Math.max(...t)-Math.min(...t)).toBeLessThan(1)})}},o={render:()=>e.jsx(p,{compact:!0,children:e.jsx("section",{"aria-label":"Profiles",children:e.jsx("div",{className:"pf-grid-representation__cards",children:[{name:"Alex Parker",src:g},{name:"Jordan Lee",src:null}].map(({name:n,src:a})=>e.jsx("article",{className:"pf-grid-representation__card","data-density":"compact",children:e.jsx("div",{className:"pf-grid-representation__identity",children:e.jsxs("a",{className:"pf-grid-representation__title",href:"#profiles",children:[e.jsx("span",{className:"pf-grid-representation__first-line",children:e.jsx(m,{src:a})}),e.jsx("span",{className:"pf-grid-representation__title-text",children:n})]})})},n))})})}),play:async({canvasElement:n})=>{const a=c(n),t=a.getByRole("link",{name:"Alex Parker"}),r=a.getByRole("link",{name:"Jordan Lee"});await s(t).toBeVisible(),await s(r.querySelector("svg")).toBeVisible(),await s(a.queryByRole("img")).toBeNull()}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <CardGroups compact>
      <section aria-label="Profiles">
        <div className="pf-grid-representation__cards">
          {[{
          name: "Alex Parker",
          src: defaultAvatar
        }, {
          name: "Jordan Lee",
          src: null
        }].map(({
          name,
          src
        }) => <article key={name} className="pf-grid-representation__card" data-density="compact">
              <div className="pf-grid-representation__identity">
                <a className="pf-grid-representation__title" href="#profiles">
                  <span className="pf-grid-representation__first-line">
                    <CardThumbnail src={src} />
                  </span>
                  <span className="pf-grid-representation__title-text">
                    {name}
                  </span>
                </a>
              </div>
            </article>)}
        </div>
      </section>
    </CardGroups>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const photo = canvas.getByRole("link", {
      name: "Alex Parker"
    });
    const fallback = canvas.getByRole("link", {
      name: "Jordan Lee"
    });
    await expect(photo).toBeVisible();
    await expect(fallback.querySelector("svg")).toBeVisible();
    await expect(canvas.queryByRole("img")).toBeNull();
  }
}`,...o.parameters?.docs?.source},description:{story:`Place CardThumbnail in the leading slot of a compact card. Its square crop
reserves the same space while the photo loads, when missing and on failure.
The photo stays inside the title link, so its label and focus order stay intact.`,...o.parameters?.docs?.description}}};const H=["MixedContent","Thumbnails"];export{l as MixedContent,o as Thumbnails,H as __namedExportsOrder,z as default};
