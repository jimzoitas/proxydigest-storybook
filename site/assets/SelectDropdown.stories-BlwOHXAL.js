import{j as m,r as d}from"./iframe-DjsGA563.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D204JtqR.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DID5VooH.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DgXSSX0T.js";import"./overlay-events-kYF8kb6a.js";import"./multi-search-select-Z0GUnRqC.js";import"./field-presentation-D6wmzHbA.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BTv0XU5e.js";import"./slot-CgQ1QYhL.js";import"./useRender-IyT20ebX.js";import"./useRenderElement-CdVmce1l.js";import"./Input-B3wxPsq3.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useTimeout-DK4S4qgE.js";import"./useOnMount-C-5MPYQ6.js";import"./useSetFieldFocused-BkEjYoK_.js";import"./useBaseUiId-B-ujyHsJ.js";import"./reason-parts-ClmrBGL2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B2pNf4dw.js";import"./search-bdumloLd.js";import"./createLucideIcon-Z8D7NMCU.js";import"./popover-CdlTso3L.js";/* empty css                 */import"./overlay-anchored-BJ_qJ_FL.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./useValueAsRef-Bf0fLaIa.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";/* empty css                            */import"./PopoverPopup-8ZOyEIVn.js";import"./useButton-BT7KrKch.js";import"./useTriggerFocusGuards-BB2VtD9X.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./inertValue-BEtH0wmu.js";import"./useTriggerSwitchTransition-B10UHU9a.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CS941tyq.js";import"./PreviewCardPopup-Bjfc7nfC.js";import"./use-group-length-DxNZYR4i.js";import"./ProxyLoader-DXaWwyNi.js";import"./useTranslation-Dc5vSiaZ.js";import"./Typography-D1EDgu06.js";import"./tooltip-BOyhINE1.js";import"./x-DnkSB0wr.js";import"./chevron-down-BUSecpYm.js";import"./check-ZxMu8DzH.js";import"./DirectionProvider-DzrTJoZu.js";import"./chevron-up-DLwLXHb0.js";import"./SelectSeparator-FrPOCsUo.js";import"./ListboxSeparator-o8jv-fad.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkeNkVx6.js";import"./getPseudoElementBounds-BI59kkZW.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Ds1mcHP8.js";import"./CompositeList-Dre1brFA.js";import"./useCompositeListItem-w6E10Tjv.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-hppa8YLt.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
