import{j as i}from"./iframe-DB1jACKI.js";import{D as n}from"./detail-workspace-split-8AnjtgFr.js";import{T as p}from"./text-LkfwDYRc.js";import{I as m}from"./input-H_plkUNU.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BaQi7nfE.js";import"./react-resizable-panels.browser-DiRWKbGA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DmsFJsG6.js";import"./createLucideIcon-BELevFOz.js";import"./tooltip-DBtEDvbr.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BbrdaB8F.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useRenderElement-DV94N1za.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTimeout-DjbdSKQy.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D4Drpnuv.js";import"./useBaseUiId-BW76iwe0.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./useRender-GUUkZQ3s.js";/* empty css                    */import"./Input-BaGWOMcs.js";import"./useSetFieldFocused-DcCKavGl.js";import"./useValueChanged-BT2uoDCM.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
