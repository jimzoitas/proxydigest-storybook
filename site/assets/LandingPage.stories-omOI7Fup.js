import{L as l}from"./LandingPage-BHnMqw9Y.js";import"./iframe-dabBkAVH.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bk08_pIi.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-aT0xSIxP.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./Indicator-Na6U93xT.js";import"./cn-a2cGjBH1.js";import"./Button-BDU1n8eZ.js";import"./useButton-CMdBFZvI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXJ1mjmi.js";import"./createLucideIcon-X_Lnu825.js";import"./separator-C0u9vpGJ.js";import"./Separator-D2tsKsQE.js";import"./Typography-CjCCvOQV.js";import"./tooltip-DMp4_4aV.js";/* empty css                 */import"./overlay-anchored-BWzux67b.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-CAOylTV4.js";import"./ReactStore-BZMU7m-I.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CCIHeiG3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useAnimationFrame-B_NLnW7h.js";import"./useOnMount-C-SbQmne.js";import"./useTimeout-JezD2cwt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./store-CBU86Uma.js";import"./useValueAsRef-DJPPZLDl.js";import"./useBaseUiId-DJyKjdf_.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";import"./as-child-button-B8FH0c0c.js";import"./overlay-events-CNet8Y6q.js";/* empty css                            */import"./PopoverPopup-BDwQg9Qo.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./useValueChanged-DkgwSQeh.js";import"./inertValue-BsQm4F06.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DfgCjerw.js";import"./PreviewCardPopup-B5nqi3cV.js";import"./use-group-length-C8kIuvbP.js";import"./useTranslation-DUHab8WI.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
