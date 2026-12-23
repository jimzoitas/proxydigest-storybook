import{j as o}from"./iframe-CCD7yW7m.js";import{a as w}from"./InputSummaryCard-WF1qM4h2.js";import{C as g}from"./CountDistribution-DzRDsHbZ.js";import"./preload-helper-PPVm8Dsz.js";import"./StatusIndicator-Cun3_gon.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./telescope-ZuG3WFk0.js";import"./createLucideIcon-o2Gsw-4W.js";import"./file-text-C0bqIQb2.js";import"./lightbulb-CdcTFeW3.js";import"./icon-BRarvBl2.js";import"./cn-M6QGW1UD.js";import"./text-p9wuHTpq.js";import"./tooltip-BCVkSSX9.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./useRender-edJbQRi8.js";import"./chevron-up-CUnBHrUJ.js";import"./chevron-down-DHG3gavN.js";import"./card-BcLNPYbC.js";const{expect:u,within:S}=__STORYBOOK_MODULE_TEST__,ve={title:"Components/Data Display/Count Distribution",component:g,tags:["autodocs"],argTypes:{dataState:{control:"radio",options:["populated","empty","partial"]}},render:({dataState:e,metrics:t,unavailableLabel:a})=>{const y=t.map((r,n)=>e==="empty"?{...r,count:0}:e==="partial"&&n<2?{...r,count:n===0?null:0}:r);return o.jsx(g,{metrics:y,unavailableLabel:a})},args:{dataState:"populated",unavailableLabel:"Unavailable",metrics:[{id:"concepts",label:"Concepts",count:6,tone:"purple"},{id:"recipes",label:"Recipes",count:4,tone:"teal"},{id:"goods",label:"Finished Goods",count:1,tone:"orange"}]},parameters:{docs:{description:{component:"A proportional bar with a full label and count for every category. The host supplies the counts, category names, and the accessible label for an unavailable count."}}}},i={},s={},p={play:async({canvasElement:e})=>{const t=S(e).getAllByRole("listitem");await u(t[2]).toHaveAttribute("data-tone","orange"),await u(e.querySelector(".pf-count-distribution__bar > [data-tone=orange]")).toBeInTheDocument(),await u(t.map(a=>a.textContent)).toEqual(["Concepts (6)","Recipes (4)","Finished Goods (1)"])}},c={render:({metrics:e,unavailableLabel:t})=>o.jsxs(o.Fragment,{children:[o.jsx(w,{title:"Hidden-veggie fruit pouch",kind:"idea",kindLabel:"Idea"}),o.jsx(g,{metrics:e,unavailableLabel:t})]}),play:async({canvasElement:e})=>{const t=S(e),a=t.getByText("Idea").closest(".pf-status-indicator-root");if(!a)throw new Error("Missing Idea indicator");const y=getComputedStyle(a),r=["paddingBlock","paddingInline","lineHeight","fontSize"],n=t.getAllByRole("listitem").map(h=>{const b=h.firstElementChild;if(!b)throw new Error("Missing count indicator");const C=getComputedStyle(b);return r.map(v=>C[v])}),f=r.map(h=>y[h]);await u(n).toEqual(n.map(()=>f))}},l={args:{dataState:"empty"}},m={args:{dataState:"partial"}},d={render:({unavailableLabel:e})=>o.jsx(g,{legend:"inline",unavailableLabel:e,metrics:[{id:"base",label:"Base",count:.75,displayValue:"75%",tone:"teal"},{id:"other",label:"Other",count:.25,displayValue:"25%"}]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "empty"
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dataState: "partial"
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: ({
    unavailableLabel
  }) => <CountDistribution legend="inline" unavailableLabel={unavailableLabel} metrics={[{
    id: "base",
    label: "Base",
    count: 0.75,
    displayValue: "75%",
    tone: "teal"
  }, {
    id: "other",
    label: "Other",
    count: 0.25,
    displayValue: "25%"
  }]} />
}`,...d.parameters?.docs?.source}}};const we=["Playground","Anatomy","CategoryCounts","InputAndProjectChips","Empty","PartialData","MeasuredShares"];export{s as Anatomy,p as CategoryCounts,l as Empty,c as InputAndProjectChips,d as MeasuredShares,m as PartialData,i as Playground,we as __namedExportsOrder,ve as default};
