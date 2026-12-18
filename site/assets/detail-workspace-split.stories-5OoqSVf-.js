import{j as i}from"./iframe-Dmyngb4V.js";import{D as n}from"./detail-workspace-split-sEGhGYgy.js";import{T as p}from"./text-BHA23-3w.js";import{I as m}from"./input-B4YyGeXr.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-CvW3DSTy.js";import"./react-resizable-panels.browser-BK0zpT7o.js";import"./use-mobile-viewport-CZBJNuxk.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-2XnaTTco.js";import"./createLucideIcon-JdDLLUQY.js";import"./tooltip-BQtLMPfe.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CGjAFkxb.js";import"./ReactStore-LDacODwM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Du4czrXG.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useRenderElement-B1YAQvgS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useOnMount-BpUexqoz.js";import"./useTimeout-XQb_tROR.js";import"./useTransitionStatus-scB9qa2X.js";import"./store-DFRJqBcJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CUrVVf3V.js";import"./useBaseUiId-1t8gcawr.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./usePopupHandleStore-Bte6ha46.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./useRender-ahbmlYll.js";/* empty css                    */import"./Input-3hz-oOv1.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./useValueChanged-Bya6pv8p.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
