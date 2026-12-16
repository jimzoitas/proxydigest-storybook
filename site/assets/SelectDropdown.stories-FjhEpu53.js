import{j as m,r as d}from"./iframe-D8FNQgxf.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BN9UNctu.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CgJ0JZxJ.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CRrBQKxX.js";import"./overlay-events-D378ggrC.js";import"./multi-search-select-DSONLE9H.js";import"./field-presentation-RHD3Uj5t.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CPzX1mJK.js";import"./slot-D1PW86bV.js";import"./useRender-m0vEKkkW.js";import"./useRenderElement-BO4PJQui.js";import"./Input-B6rovOLh.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useTimeout-CosnqtH5.js";import"./useOnMount-CJNdQ3_g.js";import"./useSetFieldFocused-C-2g2SIa.js";import"./useBaseUiId-8-y_KJNT.js";import"./reason-parts-CVoeFi1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Sr4wmEQV.js";import"./search-Bj5ySLRZ.js";import"./createLucideIcon-CGR1Q9zB.js";import"./popover-DKUTAFQW.js";/* empty css                 */import"./overlay-anchored-czMaAPe6.js";import"./TooltipProvider-BXz3v6JZ.js";import"./ReactStore-DvAR2Iu1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./store-CMZ042Xx.js";import"./useValueAsRef-Ba0i8lPe.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";/* empty css                            */import"./PopoverPopup-B_Un6Mqe.js";import"./useButton-C2XSa-da.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./useOpenInteractionType-CbSndmAW.js";import"./inertValue-pZGyyqyA.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./PreviewCardPopup-CgiQYZNP.js";import"./use-group-length-Duc1X_RK.js";import"./ProxyLoader-CwRC36tA.js";import"./useTranslation-CiX1zNw0.js";import"./Typography-Cl6Dpmjl.js";import"./tooltip-Dxiif8p3.js";import"./x-BA6DPkGP.js";import"./chevron-down-BENjvgwq.js";import"./check-BeK-hmrH.js";import"./DirectionProvider-1yQJ7dUm.js";import"./chevron-up-CY94m8kP.js";import"./SelectSeparator-DFVuLPlA.js";import"./ListboxSeparator-qURaSOF6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CsnQJeCf.js";import"./getPseudoElementBounds-CmPZYiyG.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CIoNj2-s.js";import"./CompositeList-ClU7f7rB.js";import"./useCompositeListItem-CU3_54sk.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-mSra--W9.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
