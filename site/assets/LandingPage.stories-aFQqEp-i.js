import{L as l}from"./LandingPage-Dz3oj8hL.js";import"./iframe-L_L2jDLU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CvUuIK-_.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B3Bc07TE.js";import"./useRender-BQnDswR6.js";import"./useRenderElement-DJTwnJG3.js";import"./Indicator-CYEptwt8.js";import"./cn-a2cGjBH1.js";import"./Button-Gvq67TsJ.js";import"./useButton-DY9ayhLi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dffg4QeG.js";import"./createLucideIcon-MQepE6jg.js";import"./separator-BfoWOmAA.js";import"./Separator-Dy5kRSmK.js";import"./Typography-D2zDk9CP.js";import"./tooltip-D6UtKiqT.js";/* empty css                 */import"./overlay-anchored-Czha3hFN.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-4S1DLq09.js";import"./ReactStore-ClU2J9MC.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFabCsQ4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useOnMount-C93hZwRJ.js";import"./useTimeout-CTK5VUh6.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./store-BsRTqaQg.js";import"./useValueAsRef-Bsdll4pw.js";import"./useBaseUiId-CqgZ9cq7.js";import"./safePolygon-BcJYc9AJ.js";import"./useFocus-Dl_CV-TL.js";import"./usePopupHandleStore-BSjdl8b6.js";import"./FloatingPortalLite-CX3dkGp2.js";import"./usePositioner-Dccozv9n.js";import"./DirectionContext-DhMZjkDG.js";import"./as-child-button-DbIURd1H.js";import"./overlay-events-jVNqGyee.js";/* empty css                            */import"./PopoverPopup-B8x0Ih70.js";import"./useTriggerFocusGuards-ChLuYOrv.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./useValueChanged-Crn8AXog.js";import"./inertValue-xg_hMeF3.js";import"./useTriggerSwitchTransition-BsCgQalg.js";import"./useAnchoredPopupScrollLock-BU91oswK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2rG8O0u.js";import"./PreviewCardPopup-4xQNSgId.js";import"./use-group-length-BJVcRQ3C.js";import"./useTranslation-C7aTMyrC.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
