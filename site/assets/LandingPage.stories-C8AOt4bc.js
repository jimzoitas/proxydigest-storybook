import{L as l}from"./LandingPage-DiFVQemG.js";import"./iframe-D5cnU-Q5.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CMPsZLmO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B6-q9IFB.js";import"./useRender-BmWnGMdM.js";import"./useRenderElement-JCIFqEXl.js";import"./Indicator-Bhl0afPc.js";import"./cn-a2cGjBH1.js";import"./Button-DrFMoR_0.js";import"./useButton-D3s3U2v5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CXfdBHlt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBAVi8DP.js";import"./createLucideIcon-B58riMH_.js";import"./separator-BHSMf93D.js";import"./Separator-BE-EanFG.js";import"./Typography-Bko1xaUJ.js";import"./tooltip-CAe4s6ng.js";/* empty css                 */import"./overlay-anchored-Gvz133Ma.js";import"./numeric-defaults-C8oNDY07.js";import"./TooltipProvider-2JNLM-nf.js";import"./ReactStore-aD4u01L-.js";import"./index-hOQfYw2U.js";import"./index-Dag_H3TU.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CiUo_VvW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX2-GFe-.js";import"./with-selector-DutPb5GX.js";import"./FloatingRootStore-BX0oj42-.js";import"./useOpenChangeComplete-BEA2dr5x.js";import"./useAnimationFrame-D__YizHB.js";import"./useOnMount-DaYv3Fts.js";import"./useTimeout-DUghPPSd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CGwK3W5V.js";import"./store-Bl3uI0ul.js";import"./useValueAsRef-DC5xFxBB.js";import"./useBaseUiId-BOocwKDi.js";import"./safePolygon-n589HrYv.js";import"./useFocus-BBJ-LZeG.js";import"./usePopupHandleStore-9kbEy_yz.js";import"./FloatingPortalLite-CqWKTDFR.js";import"./usePositioner-DPsd9S96.js";import"./DirectionContext-CJhLdfAX.js";import"./as-child-button-LYfs4pRI.js";import"./overlay-events-GYID8-uv.js";/* empty css                            */import"./PopoverPopup-CScnkriQ.js";import"./useTriggerFocusGuards-CVTy6Nnx.js";import"./useOpenInteractionType-C1XNMruC.js";import"./useValueChanged-WccA2QYp.js";import"./inertValue-DJvibJd9.js";import"./useTriggerSwitchTransition-DdlTQPe5.js";import"./useAnchoredPopupScrollLock-CqqGhKdt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Du1AaatY.js";import"./PreviewCardPopup-D6yHycN-.js";import"./use-group-length-C7oEBG2h.js";import"./useTranslation-B03htY9T.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
