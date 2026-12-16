import{j as i}from"./iframe-mtHtdsXJ.js";import{D as n}from"./detail-workspace-split-Dx17xJrI.js";import{T as p}from"./text-B7lMmy_Z.js";import{I as m}from"./input-CulNbAnt.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BsRDGf05.js";import"./react-resizable-panels.browser-Bh_f9k_t.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Czk7H7v2.js";import"./createLucideIcon-n-x7EfcM.js";import"./tooltip-BH-YiG0j.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BYGhDwWG.js";import"./ReactStore-Cix9Tpzl.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfwX6fKt.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./useRenderElement-CNACO8ma.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DBQiYVwq.js";import"./with-selector-BNN59UGf.js";import"./FloatingRootStore-CHjlzIL0.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./useAnimationFrame-B2byNj0p.js";import"./useOnMount-D3QEy1OR.js";import"./useTimeout-CL5bejsV.js";import"./useTransitionStatus-qXnLxg8m.js";import"./store-D1DelQVc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-zMMU7e3a.js";import"./useBaseUiId-DFsSg9c9.js";import"./safePolygon-Dy8DuzC2.js";import"./useFocus-CPCLfQL7.js";import"./usePopupHandleStore-Douzqjkk.js";import"./FloatingPortalLite-CpuN0H3q.js";import"./usePositioner-C7LP9EJZ.js";import"./DirectionContext-C369W_R3.js";import"./useRender-CZhf_Pj2.js";/* empty css                    */import"./Input-BOjtHHM4.js";import"./useSetFieldFocused-B18NzA6O.js";import"./useValueChanged-BUCZfVAV.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  },
  decorators: [Story => <div className="pf-detail-split-story-narrow">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Recipe draft")).toBeVisible();
    await expect(canvas.getByText("Combine the ingredients.")).toBeVisible();
    // Portable stories have no layout engine. Browsers apply the dense container query.
    if (canvasElement.getBoundingClientRect().width > 0) {
      await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
    }
  }
}`,...o.parameters?.docs?.source}}};const pe=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,pe as __namedExportsOrder,ne as default};
