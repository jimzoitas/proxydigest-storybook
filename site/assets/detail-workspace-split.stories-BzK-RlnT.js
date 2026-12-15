import{j as i}from"./iframe-BJPhTSVj.js";import{D as n}from"./detail-workspace-split-DlctvO2j.js";import{T as p}from"./text-69VwHKaH.js";import{I as m}from"./input-BS-B1V5r.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-Be-y3KKL.js";import"./react-resizable-panels.browser-Cum1EP8-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-BCQGOVvQ.js";import"./createLucideIcon-CH0PnAE3.js";import"./tooltip-CubI6Q_3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BVVNTlo_.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-AyFcZmhC.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./useRenderElement-C3-wVARa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./useTimeout-BChmvQ44.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./store-CrTFbota.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DU5ViY2x.js";import"./useBaseUiId-BDhvD_JV.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./useRender-Cs-Hjgoe.js";/* empty css                    */import"./Input-ClMtDQba.js";import"./useSetFieldFocused-DwLC1py3.js";import"./useValueChanged-DA8EmtLD.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const me=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,me as __namedExportsOrder,pe as default};
