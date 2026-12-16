import{j as i,r as m}from"./iframe-D1XMXMVg.js";import{S as l,F as p}from"./single-choice-filter-CmiZC7Th.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CztIlr20.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DIBg7XUh.js";import"./createLucideIcon-C-nU_vCi.js";import"./AccordionPanel-DfvHt0SK.js";import"./useControlled-Cto9HiPD.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useRenderElement-CzH-KrP4.js";import"./CompositeList-Dht8C_Na.js";import"./useCompositeListItem-C4nRMwV4.js";import"./useBaseUiId-BDcu4irX.js";import"./reason-parts-D9EROIDD.js";import"./useCollapsiblePanel-D0A24JfI.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./useAnimationFrame-R6obB7eH.js";import"./useOnMount-C9eVuHz_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-COq3hpn1.js";import"./useValueAsRef-CqCOhiDR.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BeMChHjb.js";import"./RadioGroup-CiZk402v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BFqP-FIh.js";import"./CompositeRoot-_yU2huPB.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DPIK-gxx.js";import"./CompositeItem-4N_L0XIx.js";import"./useCompositeItem-CkvN7hou.js";import"./FieldItemContext-BFX0XQau.js";import"./useAriaLabelledBy-CPIo1tzy.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DFdzJ76l.js";import"./radio-group-DdJgJAhl.js";/* empty css                 */import"./check-CgYmc2N3.js";import"./circle-DkX40U84.js";import"./RadioIndicator-C4p5K94x.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
