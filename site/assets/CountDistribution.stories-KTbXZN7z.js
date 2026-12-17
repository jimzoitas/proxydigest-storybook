import{j as i}from"./iframe-CcA-K3iZ.js";import{I as v}from"./InputSummaryCard-4b7i8cYj.js";import{C as y}from"./CountDistribution-MHBy7HFr.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-BemL-1b-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./telescope-CpOu5KnC.js";import"./createLucideIcon-BhiiPzRF.js";import"./file-text-PiALKFLt.js";import"./lightbulb-C1e9MdeA.js";import"./text-FzUQJPXt.js";import"./cn-M6QGW1UD.js";import"./tooltip-z56qLzQc.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BgCic9LL.js";import"./ReactStore-DPG_AU6i.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-4_3bomI6.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useRenderElement-C62I_SIs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./useTimeout-BlCfipDM.js";import"./useTransitionStatus-C0--u-VL.js";import"./store-BLMwkBbw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useBaseUiId-CFXOoR-P.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";import"./useRender-C4XCv22d.js";import"./icon-Cr_ImhRE.js";import"./card-CJ8i5CF4.js";const{expect:d,within:b}=__STORYBOOK_MODULE_TEST__,ft={title:"Components/Data Display/Count Distribution",component:y,tags:["autodocs"],argTypes:{dataState:{control:"radio",options:["populated","empty","partial"]}},render:({dataState:t,metrics:e,unavailableLabel:o})=>{const u=e.map((a,r)=>t==="empty"?{...a,count:0}:t==="partial"&&r<2?{...a,count:r===0?null:0}:a);return i.jsx(y,{metrics:u,unavailableLabel:o})},args:{dataState:"populated",unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:6,tone:"purple"},{id:"recipes",label:"Recipes",count:4,tone:"teal"},{id:"goods",label:"Finished Goods",count:1,tone:"orange"}]},parameters:{docs:{description:{component:"A proportional bar with a full label and count for every category. The host supplies the counts, category names, and the accessible label for an unavailable count."}}}},n={},s={},p={play:async({canvasElement:t})=>{const e=b(t).getAllByRole("listitem");await d(e[2]).toHaveAttribute("data-tone","orange"),await d(t.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument(),await d(e.map(o=>o.textContent)).toEqual(["Concepts (6)","Recipes (4)","Finished Goods (1)"])}},c={render:({metrics:t,unavailableLabel:e})=>i.jsxs(i.Fragment,{children:[i.jsx(v,{title:"Hidden-veggie fruit pouch",kind:"idea",kindLabel:"Idea"}),i.jsx(y,{metrics:t,unavailableLabel:e})]}),play:async({canvasElement:t})=>{const e=b(t),o=e.getByText("Idea").closest(".pf-status-indicator-root");if(!o)throw new Error("Missing Idea indicator");const u=getComputedStyle(o),a=["paddingBlock","paddingInline","lineHeight","fontSize"],r=e.getAllByRole("listitem").map(g=>{const h=g.firstElementChild;if(!h)throw new Error("Missing count indicator");const S=getComputedStyle(h);return a.map(C=>S[C])}),f=a.map(g=>u[g]);await d(r).toEqual(r.map(()=>f))}},m={args:{dataState:"empty"}},l={args:{dataState:"partial"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
