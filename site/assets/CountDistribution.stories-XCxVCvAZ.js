import{j as r}from"./iframe-DdmS-fNz.js";import{I as v}from"./InputSummaryCard-fRkt7G9e.js";import{C as y}from"./CountDistribution-BYR5hAq-.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-BoR8-Lbo.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./telescope-BCDSE8pQ.js";import"./createLucideIcon-sZc0XTcT.js";import"./file-text-BlsdFhZv.js";import"./lightbulb-BMu4_mDV.js";import"./text-6CFTRH_V.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./cn-M6QGW1UD.js";import"./icon-DSZ-AyaJ.js";import"./card-BxAn03Iv.js";const{expect:m,within:b}=__STORYBOOK_MODULE_TEST__,M={title:"Components/Data Display/Count Distribution",component:y,tags:["autodocs"],argTypes:{dataState:{control:"radio",options:["populated","empty","partial"]}},render:({dataState:e,metrics:t,unavailableLabel:a})=>{const u=t.map((n,o)=>e==="empty"?{...n,count:0}:e==="partial"&&o<2?{...n,count:o===0?null:0}:n);return r.jsx(y,{metrics:u,unavailableLabel:a})},args:{dataState:"populated",unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:6,tone:"purple"},{id:"recipes",label:"Recipes",count:4,tone:"teal"},{id:"goods",label:"Finished Goods",count:1,tone:"orange"}]},parameters:{docs:{description:{component:"A proportional bar with a full label and count for every category. The host supplies the counts, category names, and the accessible label for an unavailable count."}}}},s={},i={},c={play:async({canvasElement:e})=>{const t=b(e).getAllByRole("listitem");await m(t[2]).toHaveAttribute("data-tone","orange"),await m(e.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument(),await m(t.map(a=>a.textContent)).toEqual(["Concepts (6)","Recipes (4)","Finished Goods (1)"])}},p={render:({metrics:e,unavailableLabel:t})=>r.jsxs(r.Fragment,{children:[r.jsx(v,{title:"Hidden-veggie fruit pouch",kind:"idea",kindLabel:"Idea"}),r.jsx(y,{metrics:e,unavailableLabel:t})]}),play:async({canvasElement:e})=>{const t=b(e),a=t.getByText("Idea").closest(".pf-status-indicator-root");if(!a)throw new Error("Missing Idea indicator");const u=getComputedStyle(a),n=["paddingBlock","paddingInline","lineHeight","fontSize"],o=t.getAllByRole("listitem").map(g=>{const h=g.firstElementChild;if(!h)throw new Error("Missing count indicator");const S=getComputedStyle(h);return n.map(C=>S[C])}),f=n.map(g=>u[g]);await m(o).toEqual(o.map(()=>f))}},l={args:{dataState:"empty"}},d={args:{dataState:"partial"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const chips = within(canvasElement).getAllByRole("listitem");
    await expect(chips[2]).toHaveAttribute("data-tone", "orange");
    await expect(canvasElement.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument();
    await expect(chips.map(chip => chip.textContent)).toEqual(["Concepts (6)", "Recipes (4)", "Finished Goods (1)"]);
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: ({
    metrics,
    unavailableLabel
  }) => <>
      <InputSummaryCard title="Hidden-veggie fruit pouch" kind="idea" kindLabel="Idea" />
      <CountDistribution metrics={metrics} unavailableLabel={unavailableLabel} />
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const idea = canvas.getByText("Idea").closest(".pf-status-indicator-root");
    if (!idea) throw new Error("Missing Idea indicator");
    const reference = getComputedStyle(idea);
    const metrics = ["paddingBlock", "paddingInline", "lineHeight", "fontSize"] as const;
    const sizes = canvas.getAllByRole("listitem").map(item => {
      const chip = item.firstElementChild;
      if (!chip) throw new Error("Missing count indicator");
      const style = getComputedStyle(chip);
      return metrics.map(property => style[property]);
    });
    const expectedSize = metrics.map(property => reference[property]);
    await expect(sizes).toEqual(sizes.map(() => expectedSize));
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "empty"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "partial"
  }
}`,...d.parameters?.docs?.source}}};const O=["Playground","Anatomy","CategoryCounts","InputAndProjectChips","Empty","PartialData"];export{i as Anatomy,c as CategoryCounts,l as Empty,p as InputAndProjectChips,d as PartialData,s as Playground,O as __namedExportsOrder,M as default};
