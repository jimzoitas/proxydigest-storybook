import{L as l}from"./LandingPage-DaLdi_x6.js";import"./iframe-BShXrneM.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BxIHG4pN.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CrWo9Esu.js";import"./useRender-u0gAJH20.js";import"./useRenderElement-DuMzNHJd.js";import"./Indicator-DHZPmzqO.js";import"./cn-a2cGjBH1.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-8FhFwU7C.js";import"./createLucideIcon-_ylqrHef.js";import"./separator-BrOCZe7O.js";import"./Separator-DSld3x-W.js";import"./Typography-xP4PL92W.js";import"./tooltip-M_M6KyXU.js";/* empty css                 */import"./overlay-anchored-CFg8slvj.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-CTBnjZT4.js";import"./ReactStore-DsYUZiZV.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BdeZAc8Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./useTimeout-DzScB44P.js";import"./useTransitionStatus-CxXVoRn0.js";import"./store-CrdniPdT.js";import"./useValueAsRef-DesQEiyj.js";import"./useBaseUiId-8nHb-tA0.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./usePopupHandleStore-DkH66gze.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./as-child-button-DuxYtfnt.js";import"./overlay-events-syoNUo7t.js";/* empty css                            */import"./PopoverPopup-Bf1j8WXz.js";import"./useTriggerFocusGuards-BpiAKEsc.js";import"./useOpenInteractionType-CfWyHij6.js";import"./useValueChanged-Cp5AqgY1.js";import"./inertValue-DXlS1rkW.js";import"./useTriggerSwitchTransition-B50ryPDu.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YQaKc-RT.js";import"./PreviewCardPopup-s3Jag0U8.js";import"./use-group-length-CxU6Iz_O.js";import"./useTranslation-CpB5q_vP.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
