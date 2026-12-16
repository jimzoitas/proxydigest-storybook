import{L as l}from"./LandingPage-Bd9R6qBJ.js";import"./iframe-Cm8XDXTZ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BplgiA2a.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./Indicator-REpy4HqM.js";import"./cn-a2cGjBH1.js";import"./Button-DZ_CYnzd.js";import"./useButton-C-4nx-XH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BUcpWBb6.js";import"./createLucideIcon-By-PM0Zb.js";import"./separator-CyTWFxFB.js";import"./Separator-BXrBJL0a.js";import"./Typography-DRthuwwb.js";import"./tooltip-Da9bHV03.js";/* empty css                 */import"./overlay-anchored-HErYarpx.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-Debrp998.js";import"./ReactStore-Cx6cpOQ0.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2rMawbO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./useTimeout-BlAYcMUM.js";import"./useTransitionStatus-BcVNt6sM.js";import"./store-CJZtUkBm.js";import"./useValueAsRef-B29S8KL-.js";import"./useBaseUiId-Bf3Ir72F.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./as-child-button-B8etv9of.js";import"./overlay-events-c7RA8HHn.js";/* empty css                            */import"./PopoverPopup-C7liE7Qh.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./useOpenInteractionType-COu2JRzR.js";import"./useValueChanged-7c5gkoeD.js";import"./inertValue-DY2d2EZi.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./PreviewCardPopup-7AP-LYg3.js";import"./use-group-length-BPX66G11.js";import"./useTranslation-CekVV8LK.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
