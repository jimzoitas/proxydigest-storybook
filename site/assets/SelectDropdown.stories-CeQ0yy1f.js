import{j as m,r as d}from"./iframe-CwKsx64y.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DA9ZvhFa.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-z2rpXqKD.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Br02My1H.js";import"./overlay-events-YGUuXG6V.js";import"./multi-search-select-CSDglc39.js";import"./field-presentation-BICPtlOi.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-Cr48CIIS.js";import"./slot-_hv4aKZj.js";import"./useRender-Cr-6g2QJ.js";import"./useRenderElement-Bstbozfz.js";import"./Input-CashqP61.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./useTimeout-U5-re5ej.js";import"./useOnMount-Ba2wL_GR.js";import"./useLabelableId-BONpK-k_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B8OyEu17.js";import"./reason-parts-D0Ntihjt.js";import"./useValueChanged-BScBcr0b.js";import"./search-CrG74jlN.js";import"./createLucideIcon-s4YglMKd.js";import"./popover-DvhitKAX.js";/* empty css                 */import"./overlay-anchored-CJAR4mIg.js";import"./TooltipProvider-DgrUl3Z8.js";import"./ReactStore-DE7lhNKd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./useAnimationFrame-CCIiBDtn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./store-DkYLJM4R.js";import"./useValueAsRef-9myIEZ3J.js";import"./safePolygon-CoKJXpFj.js";import"./useFocus-B4IxmGdy.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./FloatingPortalLite-BMNYaj3g.js";import"./usePositioner-DdprKFAL.js";import"./DirectionContext-4vBecbXd.js";/* empty css                            */import"./PopoverPopup-DMDK50zG.js";import"./useButton-BmKKevu_.js";import"./useTriggerFocusGuards-DzSTh5PB.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./inertValue-NbM98Bag.js";import"./useTriggerSwitchTransition-Bx6gtYb8.js";import"./useAnchoredPopupScrollLock-CsPPKWOu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZxB5moY.js";import"./PreviewCardPopup-CJHrD1L0.js";import"./use-group-length-Bb7x8bvs.js";import"./ProxyLoader-0sBfxysD.js";import"./useTranslation-C0HfLu0C.js";import"./Typography-DoWoJkNH.js";import"./tooltip-AFYNtbf4.js";import"./x-D-C83bcH.js";import"./chevron-down-CL1NBhYu.js";import"./check-aCS0YYeY.js";import"./DirectionProvider-388AHv5a.js";import"./chevron-up-BTa9Q2Yu.js";import"./SelectSeparator-vTLZxPGf.js";import"./ListboxSeparator-C88Blo8g.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DwiUVWnC.js";import"./getPseudoElementBounds-NdN3_z6J.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Oh85WKPC.js";import"./CompositeList-BRqZAfeD.js";import"./useCompositeListItem-BEEWtzb8.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B_ttSR9Z.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
