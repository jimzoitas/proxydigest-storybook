import{L as l}from"./LandingPage-B5-aNUE4.js";import"./iframe-BWEHvRMn.js";import"./preload-helper-PPVm8Dsz.js";import"./button-bBLqCpbq.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cwwm5NYS.js";import"./useRender-DNg5l4o5.js";import"./useRenderElement-CH1figYU.js";import"./Indicator-YGKnwXpk.js";import"./cn-a2cGjBH1.js";import"./Button-DaaguxkE.js";import"./useButton-CvQJ3rst.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CdIJvhjd.js";import"./createLucideIcon-CsZ8LYFG.js";import"./separator-BEjATyO-.js";import"./Separator-B2-94zu5.js";import"./Typography-Dbh-IFbp.js";import"./tooltip-DrVke-RP.js";/* empty css                 */import"./overlay-anchored-CDl-VXMG.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-TlgEAYWq.js";import"./ReactStore-jukd4yAi.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq4WW8h3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./useOnMount-BlNlAGPn.js";import"./useTimeout-BV-kTsk2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./store-yj3R2quq.js";import"./useValueAsRef-D9QNQooP.js";import"./useBaseUiId-Bqnpak8l.js";import"./safePolygon-D7suSNws.js";import"./useFocus-cbfmnEbj.js";import"./usePopupHandleStore-CkAmfrP8.js";import"./FloatingPortalLite-C6UXPA20.js";import"./usePositioner-agdiNotM.js";import"./DirectionContext-DK6DKkOq.js";import"./as-child-button-DbJtFmfL.js";import"./overlay-events-BXVHk2XF.js";/* empty css                            */import"./PopoverPopup-uqY0P6c_.js";import"./useTriggerFocusGuards-B4jbzdEd.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./useValueChanged-BOsXsbUw.js";import"./inertValue-he1UHufa.js";import"./useTriggerSwitchTransition-D77eYa0l.js";import"./useAnchoredPopupScrollLock-bqPp27cn.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n1bpeDO-.js";import"./PreviewCardPopup-Bo1bdijK.js";import"./use-group-length-VP1kHl5j.js";import"./useTranslation-DgcFxiwA.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
