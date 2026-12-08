import{j as m,r as d}from"./iframe-CC4xfohG.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BzUUjHWU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dj6BsF6S.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CRSb1gvM.js";import"./overlay-events-BHyEzgiZ.js";import"./multi-search-select-D7vON8_q.js";import"./field-presentation-DRSmZcDK.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-9S6SSnkq.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./useRenderElement-BTdmyhq1.js";import"./Input-d5qId3pH.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./useTimeout-DlfsRdaP.js";import"./useOnMount-B9tgddWb.js";import"./useLabelableId-Cg2PepAV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DAqsHjBI.js";import"./reason-parts-Bi7F3qgA.js";import"./useValueChanged-B8t_zLF8.js";import"./search-CYonMIQ6.js";import"./createLucideIcon-CUqdYjQb.js";import"./popover-BKEpzxU2.js";/* empty css                 */import"./overlay-anchored-BGRJNjja.js";import"./TooltipProvider-DlVUhOlo.js";import"./ReactStore-DVqt8icx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useAnimationFrame-CjjaNLBO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./store-DsP28VA9.js";import"./useValueAsRef-BSn1UjNr.js";import"./safePolygon-Bnc0K67E.js";import"./useFocus-BXx8PWBV.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";/* empty css                            */import"./PopoverPopup-JTTTBomT.js";import"./useButton-Dw8X9zKd.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useOpenInteractionType-D16Djopo.js";import"./inertValue-Dt1uCQPP.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcIy_tKr.js";import"./PreviewCardPopup-CnUsBHln.js";import"./use-group-length-8RtZHRrw.js";import"./ProxyLoader-DY_HkEKA.js";import"./useTranslation-fcQqTp9y.js";import"./Typography-Cz11ryDM.js";import"./tooltip-CitJbpEs.js";import"./x-DeK8S5zS.js";import"./chevron-down-sWeZ9LZl.js";import"./check-Ct2EMjRZ.js";import"./DirectionProvider-CVYh-yuG.js";import"./chevron-up-CfA9z0xn.js";import"./SelectSeparator-DQoL1o8o.js";import"./ListboxSeparator-D01AygVR.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DkIWbK74.js";import"./getPseudoElementBounds-DR95eK-E.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DcMvnmTd.js";import"./CompositeList-lwOQ78FF.js";import"./useCompositeListItem-D14S03ES.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BhrFpMUB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
