import{L as l}from"./LandingPage-4-lLFG8h.js";import"./iframe-PRbeaco5.js";import"./preload-helper-PPVm8Dsz.js";import"./button-XOU6XfEY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D2cVog1q.js";import"./useRender-Bspd7swU.js";import"./useRenderElement-BiO2GhgR.js";import"./Indicator-CYXjDA7y.js";import"./cn-a2cGjBH1.js";import"./Button-CkhdXyTE.js";import"./useButton-BhexMqY1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DNfQmgEq.js";import"./createLucideIcon-CrJ2zuZo.js";import"./separator-kM5oFmw-.js";import"./Separator-DGgSXJ0k.js";import"./Typography-BciJ3dWJ.js";import"./tooltip-CCIq9GVD.js";/* empty css                 */import"./overlay-anchored-C-v508JL.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-DisRIAy9.js";import"./ReactStore-DDk-dMBj.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B-uZDyLN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useAnimationFrame-CGM7pA9k.js";import"./useOnMount-BpCq994W.js";import"./useTimeout-CuNDBZ5I.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bciy_NVo.js";import"./store-CavrCiL1.js";import"./useValueAsRef-Lg8kfqFO.js";import"./useBaseUiId-CRbAULKe.js";import"./safePolygon-LThQOx9A.js";import"./useFocus-sTm8XJjG.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./FloatingPortalLite-D5HC09Et.js";import"./usePositioner-B1OTMtp_.js";import"./DirectionContext-CvArcpet.js";import"./as-child-button-Ds7F5cFm.js";import"./overlay-events-KH0AwDSw.js";/* empty css                            */import"./PopoverPopup-CE0AazCJ.js";import"./useTriggerFocusGuards-D4K1Bujo.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./useValueChanged-B3CaI0hi.js";import"./inertValue-DqWXrZBd.js";import"./useTriggerSwitchTransition-Aq0BiQwl.js";import"./useAnchoredPopupScrollLock-A7jtI_AM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B5232XgZ.js";import"./PreviewCardPopup-CMSQx4zk.js";import"./use-group-length-1bVsSzZK.js";import"./useTranslation-VINno5yQ.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
