import{j as m,r as d}from"./iframe-i7J4H0i-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D9wt7Tw2.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CqrrT_wL.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DKsGAs9f.js";import"./overlay-events-Ai0gMEKO.js";import"./multi-search-select-_rV3mMG0.js";import"./field-presentation-5V3YKkvL.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-OlRhLWUB.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./useRenderElement-C_4Sdob6.js";import"./Input-SqO495rA.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./useTimeout-Cb6ELCpy.js";import"./useOnMount-DluwfJR1.js";import"./useLabelableId-D2x9R2DW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CB4Hn50s.js";import"./reason-parts-BTqOeHbu.js";import"./useValueChanged-CcgPv7Q_.js";import"./search-BwbPRW9z.js";import"./createLucideIcon-CTOGTvxC.js";import"./popover-C-5Jog94.js";/* empty css                 */import"./overlay-anchored-CLYrSDOn.js";import"./TooltipProvider-BCi6pxql.js";import"./ReactStore-fjE7Ev60.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useAnimationFrame-DwxE80BR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./store-DKmDz6oQ.js";import"./useValueAsRef-BSx7kni9.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";/* empty css                            */import"./PopoverPopup-Y7JZvwhh.js";import"./useButton-CcGZA7hR.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./inertValue-BtwVQ0Si.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./PreviewCardPopup-ZAWv24Iz.js";import"./use-group-length-D9chhXjX.js";import"./ProxyLoader-CvZqNeyc.js";import"./useTranslation-DMr_TXJj.js";import"./Typography-DawWPyie.js";import"./tooltip-D1OZI5Ln.js";import"./x-CarLLnaM.js";import"./chevron-down-Dka2rMZZ.js";import"./check-fA2YdcSr.js";import"./DirectionProvider-DTLIuN1T.js";import"./chevron-up-DvYT_jXT.js";import"./SelectSeparator-DKlZKgu_.js";import"./ListboxSeparator-BymBJEGq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BOGwylMK.js";import"./getPseudoElementBounds-BYaDgv6S.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Kr5Fgx3P.js";import"./CompositeList-BNn6kUDB.js";import"./useCompositeListItem-LwntFrxI.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-nIF0LKLA.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
