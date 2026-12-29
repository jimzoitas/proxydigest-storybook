import{j as m,r as d}from"./iframe-CNVk05ev.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-PRJtnR0-.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DOcjXMJq.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D-7guWCH.js";import"./overlay-events-Cu6kMwSt.js";import"./multi-search-select-CydzUwcm.js";import"./field-presentation-D1McD4Zo.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-DC-VfuA7.js";import"./slot-CHJdZgBp.js";import"./useRender-xI2v_R8i.js";import"./useRenderElement-C3oiV3Lt.js";import"./Input-a0HN718j.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useTimeout-BcjLjXEA.js";import"./useOnMount-08PxQn4d.js";import"./useSetFieldFocused-DL1uBIzz.js";import"./useBaseUiId-BdZS57dr.js";import"./reason-parts-DCvkCt1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vg2kxIjn.js";import"./search-C8kwedUP.js";import"./createLucideIcon-CymEKIZ2.js";import"./popover-2hrRBZvy.js";/* empty css                 */import"./overlay-anchored-CPhJNKfa.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./useValueAsRef-DCQrAozy.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";/* empty css                            */import"./PopoverPopup-BQUBGMKT.js";import"./useButton-RLglVp_8.js";import"./useTriggerFocusGuards-CK24rg0L.js";import"./useOpenInteractionType-XFdzyOwu.js";import"./inertValue-BDqJrDqD.js";import"./useTriggerSwitchTransition-BexG1reV.js";import"./useAnchoredPopupScrollLock-BQsNgZjX.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5eQSEuV.js";import"./PreviewCardPopup-D_b4FSr_.js";import"./use-group-length-DMnAGYAT.js";import"./ProxyLoader-BfjFc7dp.js";import"./useTranslation-CnqmMGMS.js";import"./Typography-BMQmKkt7.js";import"./tooltip-DHf0csLk.js";import"./x-B6MDocRq.js";import"./chevron-down-mw3CESGI.js";import"./check-Bqil1n4W.js";import"./DirectionProvider-BZRbnUwm.js";import"./chevron-up-BszRcjjA.js";import"./SelectSeparator-CvfQeK4V.js";import"./ListboxSeparator-iZNcNUmv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CXT6rpPu.js";import"./getPseudoElementBounds-DLwnjkh3.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-B_0YETB1.js";import"./CompositeList-D5PPpe1G.js";import"./useCompositeListItem-QmL-aKgT.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CgSqoV-m.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
