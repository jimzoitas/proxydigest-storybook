import{j as i}from"./iframe-QUvk1J-y.js";import{I as v}from"./InputSummaryCard-DiN7NJah.js";import{C as y}from"./CountDistribution-DdQiR9KB.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-C3VZu3nV.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./telescope-DK_-5YE1.js";import"./createLucideIcon-Bk1c8ymN.js";import"./file-text-BGybnNzZ.js";import"./lightbulb-BVW2WGpG.js";import"./text-ByzwdQC3.js";import"./cn-M6QGW1UD.js";import"./tooltip-DlGNQnjh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DmVhlNMV.js";import"./ReactStore-CpaCtWyb.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BxgCihJN.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./useRenderElement-CRX8oxAU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useOnMount-CFgvkH7l.js";import"./useTimeout-BPPeNrDf.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./store-C5JzEmyp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Cihm1ZR2.js";import"./useBaseUiId-CM5o64cH.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";import"./useRender-DyIZ7xFJ.js";import"./icon-BIie0JYk.js";import"./card-0tazKGem.js";const{expect:d,within:b}=__STORYBOOK_MODULE_TEST__,ft={title:"Components/Data Display/Count Distribution",component:y,tags:["autodocs"],argTypes:{dataState:{control:"radio",options:["populated","empty","partial"]}},render:({dataState:t,metrics:e,unavailableLabel:o})=>{const u=e.map((a,r)=>t==="empty"?{...a,count:0}:t==="partial"&&r<2?{...a,count:r===0?null:0}:a);return i.jsx(y,{metrics:u,unavailableLabel:o})},args:{dataState:"populated",unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:6,tone:"purple"},{id:"recipes",label:"Recipes",count:4,tone:"teal"},{id:"goods",label:"Finished Goods",count:1,tone:"orange"}]},parameters:{docs:{description:{component:"A proportional bar with a full label and count for every category. The host supplies the counts, category names, and the accessible label for an unavailable count."}}}},n={},s={},p={play:async({canvasElement:t})=>{const e=b(t).getAllByRole("listitem");await d(e[2]).toHaveAttribute("data-tone","orange"),await d(t.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument(),await d(e.map(o=>o.textContent)).toEqual(["Concepts (6)","Recipes (4)","Finished Goods (1)"])}},c={render:({metrics:t,unavailableLabel:e})=>i.jsxs(i.Fragment,{children:[i.jsx(v,{title:"Hidden-veggie fruit pouch",kind:"idea",kindLabel:"Idea"}),i.jsx(y,{metrics:t,unavailableLabel:e})]}),play:async({canvasElement:t})=>{const e=b(t),o=e.getByText("Idea").closest(".pf-status-indicator-root");if(!o)throw new Error("Missing Idea indicator");const u=getComputedStyle(o),a=["paddingBlock","paddingInline","lineHeight","fontSize"],r=e.getAllByRole("listitem").map(g=>{const h=g.firstElementChild;if(!h)throw new Error("Missing count indicator");const S=getComputedStyle(h);return a.map(C=>S[C])}),f=a.map(g=>u[g]);await d(r).toEqual(r.map(()=>f))}},m={args:{dataState:"empty"}},l={args:{dataState:"partial"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const chips = within(canvasElement).getAllByRole("listitem");
    await expect(chips[2]).toHaveAttribute("data-tone", "orange");
    await expect(canvasElement.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument();
    await expect(chips.map(chip => chip.textContent)).toEqual(["Concepts (6)", "Recipes (4)", "Finished Goods (1)"]);
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "empty"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "partial"
  }
}`,...l.parameters?.docs?.source}}};const St=["Playground","Anatomy","CategoryCounts","InputAndProjectChips","Empty","PartialData"];export{s as Anatomy,p as CategoryCounts,m as Empty,c as InputAndProjectChips,l as PartialData,n as Playground,St as __namedExportsOrder,ft as default};
