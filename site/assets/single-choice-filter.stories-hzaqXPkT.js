import{j as i,r as m}from"./iframe-CBFBASTT.js";import{S as l,F as p}from"./single-choice-filter-BxZxPdFZ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BWhPRRgg.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BkhA2iKK.js";import"./createLucideIcon-CLSovulM.js";import"./AccordionPanel-ByTqisT3.js";import"./useControlled-u-ZUXr4o.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./useRenderElement-D0RNHffh.js";import"./CompositeList-sua_wDc8.js";import"./useCompositeListItem-n_Ttc3gs.js";import"./useBaseUiId-WLWqp5mb.js";import"./reason-parts-Db9EcnzK.js";import"./useCollapsiblePanel-HiQjvXBB.js";import"./useTransitionStatus-BlrcH0f8.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-7RhhU_wR.js";import"./useValueAsRef-O51JXI4l.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C7LhZ1wn.js";import"./RadioGroup-CpGxFj3q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B2lpmqMl.js";import"./CompositeRoot-DwDnjNFM.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-GW0Lu9Zd.js";import"./CompositeItem-CC6kUAEu.js";import"./useCompositeItem-DZiIQJ6L.js";import"./FieldItemContext-D9qL5nYC.js";import"./useAriaLabelledBy-t-cxZRDS.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BLDkH38B.js";import"./radio-group-D8JT8LTu.js";/* empty css                 */import"./check-4P9KRppw.js";import"./circle-qflPydoo.js";import"./RadioIndicator-DtIFKHVa.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
