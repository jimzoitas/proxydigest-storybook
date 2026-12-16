import{j as i}from"./iframe-Cm8XDXTZ.js";import{D as n}from"./detail-workspace-split-DAVJs6BI.js";import{T as p}from"./text-C12HoGkG.js";import{I as m}from"./input-2sN2JW_k.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-CWnT9o_v.js";import"./react-resizable-panels.browser-BcGTcEnr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DrvxNlZ2.js";import"./createLucideIcon-By-PM0Zb.js";import"./tooltip-Dtr02R7A.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Debrp998.js";import"./ReactStore-Cx6cpOQ0.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2rMawbO.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useRenderElement-D7iaB06C.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./useTimeout-BlAYcMUM.js";import"./useTransitionStatus-BcVNt6sM.js";import"./store-CJZtUkBm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B29S8KL-.js";import"./useBaseUiId-Bf3Ir72F.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./useRender-4GSQzabl.js";/* empty css                    */import"./Input-C-5sJww_.js";import"./useSetFieldFocused-BB4TMaGU.js";import"./useValueChanged-7c5gkoeD.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
