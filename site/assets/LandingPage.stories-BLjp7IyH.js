import{L as l}from"./LandingPage-Hz_125Ev.js";import"./iframe-jmFQHutx.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B3V__4e4.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BvoIJTwq.js";import"./useRender-D0-s_E1H.js";import"./useRenderElement-CODTPGFq.js";import"./Indicator-DrrqATtU.js";import"./cn-a2cGjBH1.js";import"./Button-xtY320Sr.js";import"./useButton-CKbX4LAa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQmadGm3.js";import"./createLucideIcon-BLXKHNAn.js";import"./separator-BFGY1XvG.js";import"./Separator-BccTGlkt.js";import"./Typography-BxNE5e6T.js";import"./tooltip-CC_fao8G.js";/* empty css                 */import"./overlay-anchored-BYNZFAc3.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-CHsisWLV.js";import"./ReactStore-aMHUcP0b.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C4xdeIMg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useOnMount-BVhOm4G9.js";import"./useTimeout-uj98EjGm.js";import"./useTransitionStatus-D-d_mqDE.js";import"./store-f1GVzL2E.js";import"./useValueAsRef-_g8ywxdU.js";import"./useBaseUiId-UPVEREkw.js";import"./safePolygon-C5KIVaV9.js";import"./useFocus-P14a6kOn.js";import"./usePopupHandleStore-fCalczXA.js";import"./FloatingPortalLite-CnNppex3.js";import"./usePositioner-BFYZgE4-.js";import"./DirectionContext-e1VoS9gl.js";import"./as-child-button-BNRd0ZkX.js";import"./overlay-events-B-AZ1aSp.js";/* empty css                            */import"./PopoverPopup-CPBoeoQ4.js";import"./useTriggerFocusGuards-BK7loaC1.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./useValueChanged-MlLv9_v_.js";import"./inertValue-D13Impme.js";import"./useTriggerSwitchTransition-3PXLLpUs.js";import"./useAnchoredPopupScrollLock-Dm7HHpuF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CDKOGhme.js";import"./PreviewCardPopup-JPhME3Dj.js";import"./use-group-length-qKvR2b3w.js";import"./useTranslation-BHVtm6mE.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
