import{j as i,r as m}from"./iframe-BUDaFdQ9.js";import{S as l,F as p}from"./single-choice-filter-DFJ59ixr.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BIMjQV2n.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-niQ89XE8.js";import"./createLucideIcon-hX0SH0rq.js";import"./AccordionPanel-CW_F8X5Y.js";import"./useControlled-D2ra5VDJ.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./useRenderElement-Cjfvgsqw.js";import"./CompositeList-DGkTLvTE.js";import"./useCompositeListItem-DMPwA4Y7.js";import"./useBaseUiId-BGg-IntV.js";import"./reason-parts-BXnykhF_.js";import"./useCollapsiblePanel-B4QMOPAb.js";import"./useTransitionStatus-scHsS7mF.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BvA7dCdn.js";import"./useValueAsRef-DtFihlBQ.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DVqP3gGh.js";import"./RadioIndicator-DvjNGylF.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Dq2r-2Nu.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-B3MjGDN7.js";import"./useLabelableId-BzCEImIe.js";import"./useValueChanged-BnT54ixY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-Czgm2Fke.js";import"./useCompositeItem-DiY63_wV.js";import"./FieldItemContext-PpJGACQK.js";import"./useAriaLabelledBy-Z2jSqrZe.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-C8lbLZed.js";/* empty css                 */import"./check-DYUV24PK.js";import"./circle-MpgZdULX.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
