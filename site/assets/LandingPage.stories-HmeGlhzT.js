import{L as l}from"./LandingPage-BVuAlIY8.js";import"./iframe-DdmS-fNz.js";import"./preload-helper-PPVm8Dsz.js";import"./button-g6aL5LGX.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B8CyMhWz.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./Indicator-Cv9QlQjs.js";import"./cn-a2cGjBH1.js";import"./Button-D8YUXeYk.js";import"./useButton-BXd4vNVj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-RMskxaMV.js";import"./createLucideIcon-sZc0XTcT.js";import"./separator-BYqjnjum.js";import"./Separator-CPyWxHU5.js";import"./Typography-D2BCxqab.js";import"./tooltip-DGqNeMzm.js";/* empty css                 */import"./overlay-anchored-BbdRVO5o.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-BWKaQqUC.js";import"./ReactStore-BjOdhpGl.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DEDLZVwP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-96i-_HtU.js";import"./with-selector-DKfxw9IY.js";import"./FloatingRootStore-WyvrXHat.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useOnMount--sR7I9EZ.js";import"./useTimeout-DwSALQWL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-rFGGVKUU.js";import"./store-C_mmBHP9.js";import"./useValueAsRef-owg3GzKX.js";import"./useBaseUiId-B7-HydOK.js";import"./safePolygon-DwwnlKNs.js";import"./useFocus-BSf_NRRB.js";import"./usePopupHandleStore-Bk79M0hE.js";import"./FloatingPortalLite-BUSw-vav.js";import"./usePositioner-CktyjnpB.js";import"./DirectionContext-YCngWWIw.js";import"./as-child-button-x2oI9iym.js";import"./overlay-events-DWsxR_NU.js";/* empty css                            */import"./PopoverPopup-yUutKHJ2.js";import"./useTriggerFocusGuards-CBYNRgm3.js";import"./useOpenInteractionType-DYBqTGKi.js";import"./useValueChanged-Caa-4-pt.js";import"./inertValue-DkJS263h.js";import"./useTriggerSwitchTransition-CokvKyx1.js";import"./useAnchoredPopupScrollLock-vXgUsgqS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B7pQBrDG.js";import"./PreviewCardPopup-DdoDvMtN.js";import"./use-group-length-CbbMj1nT.js";import"./useTranslation-CgFcuHSU.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
