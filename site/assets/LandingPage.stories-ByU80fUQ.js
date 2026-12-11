import{L as l}from"./LandingPage-XLunLtOl.js";import"./iframe-BhTdOXay.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DuGA3wcP.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./useRenderElement-Bt62cZ9x.js";import"./Indicator-l3FsVQrG.js";import"./cn-a2cGjBH1.js";import"./Button-DBTuoguq.js";import"./useButton-Ca47kTRb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D6PdVabT.js";import"./createLucideIcon-CNLlmQGS.js";import"./separator-C2rkdMEM.js";import"./Separator-DzQan884.js";import"./Typography-CQw1YMjs.js";import"./tooltip-DC39MKgM.js";/* empty css                 */import"./overlay-anchored-CtUdkUUv.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-DQ-pHRUR.js";import"./ReactStore-Cw2VHcQt.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C80QYobX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./useOnMount-DhxQIUvQ.js";import"./useTimeout-Z6fnq025.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DYy0cioq.js";import"./store-CNSgobkO.js";import"./useValueAsRef-CdE3VXAA.js";import"./useBaseUiId-EgZJ7mry.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";import"./as-child-button-C44jYA9O.js";import"./overlay-events-DrIHnH8Q.js";/* empty css                            */import"./PopoverPopup-B8XpuQnB.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./useValueChanged-DSZJ1gQS.js";import"./inertValue-DlDoBd2B.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./useTranslation-DI67iuQz.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
