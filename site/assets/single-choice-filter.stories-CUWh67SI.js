import{j as i,r as m}from"./iframe-B0U7VDM3.js";import{S as l,F as p}from"./single-choice-filter-DLQE56xR.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Br4kl2M-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CES8LEqv.js";import"./createLucideIcon-Dl6ToLoB.js";import"./AccordionPanel-IR6q4Nqi.js";import"./useControlled-Uq-dWIr6.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./useRenderElement-B7KeiO5H.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./useBaseUiId-CgR1faIP.js";import"./reason-parts-B5D2EHzm.js";import"./useCollapsiblePanel-D68rRj6t.js";import"./useTransitionStatus-AapAxqlv.js";import"./useAnimationFrame-BxVclzRw.js";import"./useOnMount-DYhbhnNG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-c9EwMmcQ.js";import"./useValueAsRef-D7KRNm58.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C8kSGF5t.js";import"./RadioGroup-EFD10CgN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./CompositeRoot-J_hPiRUw.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-B-33kExt.js";import"./CompositeItem-BRlJm7L1.js";import"./useCompositeItem-DV5pO_1r.js";import"./FieldItemContext-C3FtEn4d.js";import"./useAriaLabelledBy-CE8_idOW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CGVyTQZE.js";import"./radio-group-BJ-gs8eW.js";/* empty css                 */import"./check-BYLPdD2K.js";import"./circle-X2sNnPvo.js";import"./RadioIndicator-CWX7aUZD.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
