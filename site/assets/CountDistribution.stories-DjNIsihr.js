import{j as i}from"./iframe-BBISzmCI.js";import{a as v}from"./InputSummaryCard-xGIULjYf.js";import{C as y}from"./CountDistribution-Ctj3F2Js.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-BWyKxv0A.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./telescope-B6rjXRcz.js";import"./createLucideIcon-D50Xmh0v.js";import"./file-text-DxcVlas-.js";import"./lightbulb-zL3AA6u7.js";import"./icon-UXBazCzf.js";import"./cn-M6QGW1UD.js";import"./text-CTQklgS1.js";import"./tooltip-CTZJKCxP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZBe7xgk.js";import"./ReactStore-Bb1K8Hvp.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CFO_jWR0.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useOnMount-BYuI2ix4.js";import"./useTimeout-D3SxpvOQ.js";import"./useTransitionStatus-BH9lDyop.js";import"./store-PpR6QJfq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DD6NltCK.js";import"./useBaseUiId-DG92bvco.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./useRender-D5pxNUx1.js";import"./chevron-up-LtIYi5Kp.js";import"./chevron-down-BnyrXYkX.js";import"./card-o3EZarbC.js";const{expect:d,within:b}=__STORYBOOK_MODULE_TEST__,Ct={title:"Components/Data Display/Count Distribution",component:y,tags:["autodocs"],argTypes:{dataState:{control:"radio",options:["populated","empty","partial"]}},render:({dataState:t,metrics:e,unavailableLabel:o})=>{const u=e.map((a,r)=>t==="empty"?{...a,count:0}:t==="partial"&&r<2?{...a,count:r===0?null:0}:a);return i.jsx(y,{metrics:u,unavailableLabel:o})},args:{dataState:"populated",unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:6,tone:"purple"},{id:"recipes",label:"Recipes",count:4,tone:"teal"},{id:"goods",label:"Finished Goods",count:1,tone:"orange"}]},parameters:{docs:{description:{component:"A proportional bar with a full label and count for every category. The host supplies the counts, category names, and the accessible label for an unavailable count."}}}},n={},s={},p={play:async({canvasElement:t})=>{const e=b(t).getAllByRole("listitem");await d(e[2]).toHaveAttribute("data-tone","orange"),await d(t.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument(),await d(e.map(o=>o.textContent)).toEqual(["Concepts (6)","Recipes (4)","Finished Goods (1)"])}},c={render:({metrics:t,unavailableLabel:e})=>i.jsxs(i.Fragment,{children:[i.jsx(v,{title:"Hidden-veggie fruit pouch",kind:"idea",kindLabel:"Idea"}),i.jsx(y,{metrics:t,unavailableLabel:e})]}),play:async({canvasElement:t})=>{const e=b(t),o=e.getByText("Idea").closest(".pf-status-indicator-root");if(!o)throw new Error("Missing Idea indicator");const u=getComputedStyle(o),a=["paddingBlock","paddingInline","lineHeight","fontSize"],r=e.getAllByRole("listitem").map(g=>{const h=g.firstElementChild;if(!h)throw new Error("Missing count indicator");const S=getComputedStyle(h);return a.map(C=>S[C])}),f=a.map(g=>u[g]);await d(r).toEqual(r.map(()=>f))}},m={args:{dataState:"empty"}},l={args:{dataState:"partial"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};const vt=["Playground","Anatomy","CategoryCounts","InputAndProjectChips","Empty","PartialData"];export{s as Anatomy,p as CategoryCounts,m as Empty,c as InputAndProjectChips,l as PartialData,n as Playground,vt as __namedExportsOrder,Ct as default};
