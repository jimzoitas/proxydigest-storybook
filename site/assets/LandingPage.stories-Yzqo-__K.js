import{L as l}from"./LandingPage-HIY2SVAq.js";import"./iframe-ItAp_0GE.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CrB0kK5l.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-qFaV1TeC.js";import"./useRender-DLr0Rr56.js";import"./useRenderElement-Bn2aFjBJ.js";import"./Indicator-CsA0tFYo.js";import"./cn-a2cGjBH1.js";import"./Button-89YgHdB5.js";import"./useButton-D2c_jmQQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WWUE8N_X.js";import"./createLucideIcon-DPHEKMmy.js";import"./separator-C_eUMvwt.js";import"./Separator-BOKn2pvn.js";import"./Typography-VOM2QRYM.js";import"./tooltip-B0yoG3Un.js";/* empty css                 */import"./overlay-anchored-DRtgPE3f.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-CqPb6atu.js";import"./ReactStore-CbHnW586.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B4kE8WSv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useOnMount-CSTIfzBV.js";import"./useTimeout-HbMWBegj.js";import"./useTransitionStatus-BRMdSh9N.js";import"./store-DfUcIsNa.js";import"./useValueAsRef-etF0Ctre.js";import"./useBaseUiId-DJH3ehLG.js";import"./safePolygon-DH__y3s7.js";import"./useFocus-BDSWA8Ze.js";import"./usePopupHandleStore-BiblOH6t.js";import"./FloatingPortalLite-oUjcyF5U.js";import"./usePositioner-CulWJLAt.js";import"./DirectionContext-HX-vnGY-.js";import"./as-child-button-Bh4G-0DG.js";import"./overlay-events-BbqnMBMg.js";/* empty css                            */import"./PopoverPopup-DQdqp30F.js";import"./useTriggerFocusGuards-fjs5z-nE.js";import"./useOpenInteractionType-YLeWiEP4.js";import"./useValueChanged-Dy7OycmT.js";import"./inertValue-__NMJ7rU.js";import"./useTriggerSwitchTransition-B-y1a6MK.js";import"./useAnchoredPopupScrollLock-BBxBpI2V.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSw-CUQV.js";import"./PreviewCardPopup-DTQNrjUC.js";import"./use-group-length-DEDinJJL.js";import"./useTranslation-CPYctFyU.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
