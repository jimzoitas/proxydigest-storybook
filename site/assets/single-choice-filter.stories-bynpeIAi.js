import{j as i,r as m}from"./iframe-91xs5pTf.js";import{S as l,F as p}from"./single-choice-filter-BACqbAQM.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Bhgx5tqc.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DTVGU743.js";import"./createLucideIcon-D4aq0Afk.js";import"./AccordionPanel-E3HfU4E9.js";import"./useControlled-CML1ZwKw.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./useRenderElement-DMF2Q5C4.js";import"./CompositeList-_UXL25o-.js";import"./useCompositeListItem-BRGUGjhg.js";import"./useBaseUiId-CUEUsB7D.js";import"./reason-parts-DVCrse32.js";import"./useCollapsiblePanel-Cri7kMZV.js";import"./useTransitionStatus-BBgZOXbd.js";import"./useAnimationFrame-C-ipZOnK.js";import"./useOnMount-DaPlvlcM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-puo15w67.js";import"./useValueAsRef-vWV1JUUv.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-6k004Mdy.js";import"./RadioGroup-Dl1grORu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DITbQJJA.js";import"./CompositeRoot-DSd7akzT.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DQZY7wdQ.js";import"./CompositeItem-B7nzD8Si.js";import"./useCompositeItem-Dgn2FTpi.js";import"./FieldItemContext-CyEFpEE4.js";import"./useAriaLabelledBy-Ctmx1ZgS.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-AOuWlG3a.js";import"./radio-group-DJIpKetN.js";/* empty css                 */import"./check-CjXfmwvZ.js";import"./circle-DhzwkJy5.js";import"./RadioIndicator-Cbwuci6I.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
