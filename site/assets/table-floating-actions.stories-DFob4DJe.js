import{j as e,i as s,r as B}from"./iframe-DSBlVsdd.js";/* empty css                      */import{T as C,u as j}from"./provider-DFnexY55.js";import{a as t,D}from"./table-floating-actions-D9gyxha5.js";import{D as n}from"./download-D07xOxXM.js";import{T as y}from"./trash-2-Dkwpyo0r.js";import{C as w}from"./copy-DFJf8rwN.js";import{X as S}from"./x-Ch5lQj01.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C3N-3v_6.js";import"./index-DRlY9EGU.js";import"./helpers-hdzutEfv.js";import"./numeric-defaults-RYMSUR0g.js";import"./pagination-defaults-C2n2DB6-.js";import"./resolved-token-value-FJX-5wiF.js";import"./button-B0cWuG-O.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CSoCbq4f.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./Indicator-C330mIdP.js";import"./cn-a2cGjBH1.js";import"./Button-DhKp58Qp.js";import"./useButton-bywwXgLg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";import"./tooltip-C-rfUFbd.js";/* empty css                 */import"./overlay-anchored-C_UY-1Hl.js";import"./TooltipProvider-DcTCq-rv.js";import"./ReactStore-VDJFEDQB.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-PRaFrkBu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./useTimeout-EDNHkg4E.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./store-BGKfuUqf.js";import"./useValueAsRef-CiaYxANv.js";import"./useBaseUiId-BKOXeksE.js";import"./safePolygon-CV7GmAWG.js";import"./useFocus-D92HrWSp.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./FloatingPortalLite-Dac1osWJ.js";import"./usePositioner-C2LXMNxA.js";import"./DirectionContext-FvMcCCQW.js";import"./as-child-button-DQwySOkT.js";import"./overlay-events-CK_NH17w.js";/* empty css                            */import"./PopoverPopup-3012KAaT.js";import"./useTriggerFocusGuards-Tl0oAaDS.js";import"./useOpenInteractionType-Cei9atMq.js";import"./useValueChanged-C1bOaABk.js";import"./inertValue-CjnH6TKm.js";import"./useTriggerSwitchTransition-BkJfriRh.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BFnezDBT.js";import"./PreviewCardPopup-B4kLpX8y.js";import"./use-group-length-BTFJDgwE.js";import"./proxy-D_OGgYsw.js";import"./loader-ImeDyqsz.js";const{fn:r}=__STORYBOOK_MODULE_TEST__,v=[{id:"prod-1",name:"Oat barista blend",description:"Foamable oat drink for coffee bars",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1},{id:"prod-2",name:"Protein granola",description:"High protein clusters with pea crisps",createdAt:"2026-01-20T14:45:00Z",updatedAt:"2026-02-11T16:30:00Z",createdBy:"Alex Storybook",tenantId:1},{id:"prod-3",name:"Cashew cream cheese",description:"Cultured cashew spread",createdAt:"2025-12-02T09:00:00Z",updatedAt:"2026-01-05T11:20:00Z",createdBy:"Alex Storybook",tenantId:1}],k=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function z({ids:o}){const{table:a}=j();return B.useEffect(()=>{a.setRowSelection(Object.fromEntries(o.map(T=>[T,!0])))},[a,o]),null}function x(){const{table:o}=j(),a=o.getFilteredSelectedRowModel().rows.length;return e.jsxs("div",{className:"pf-story-data-grid-table-floating-actions-action-trigger",children:[s.t("common:table.floatingActions.selected",{count:a}),e.jsx("button",{type:"button",onClick:()=>o.resetRowSelection(),className:"pf-story-data-grid-table-floating-actions-action-dismiss",title:s.t("common:table.floatingActions.deselectAll"),children:e.jsx(S,{className:"pf-story-icon"})})]})}function i({selectedIds:o=[],children:a,...T}){return e.jsxs(C,{data:v,columns:k,isLoading:!1,isCheckboxVisible:!0,isPaginationVisible:!1,children:[e.jsx(z,{ids:o}),e.jsx("p",{className:"pf-story-note",children:"The bar is portalled to document.body and fixed at the bottom centre of the viewport. Press Escape to clear the selection."}),e.jsx(D,{...T,children:a})]})}const eo={title:"Components/Data Display/Data Grid/Internals/DataTableActionBar",id:"design-system-data-table-datatableactionbar",component:D,subcomponents:{DataTableActionBarAction:t},tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-floating-actions.tsx`. Its source is `src/design-system/components/data-table/components/table-floating-actions.tsx`; the usage notes below describe the original. Floating bulk-actions toolbar: a framer-motion animated role=toolbar portalled to `container` (or document.body) and fixed at the bottom centre, visible while the table has a selection or when forced with `visible`; a global Escape clears the selection. `DataTableActionBarAction` is its compact secondary Button with an optional tooltip and an isPending spinner. Used by 1 file, src/components/proxy-reusables/table/components/table-floating-actions-content.tsx (TableSelectionBar), which TableCore mounts for every table with checkboxes. Source: src/components/proxy-reusables/table/components/table-floating-actions.tsx."}}},argTypes:{visible:{control:"boolean"},className:{control:"text"},container:{control:!1},children:{control:!1}},render:o=>e.jsx(i,{...o})},c={args:{className:"pf-story-data-grid-table-floating-actions-action-bar"},render:o=>e.jsxs(i,{...o,selectedIds:["prod-1","prod-3"],children:[e.jsx(x,{}),e.jsx("div",{className:"pf-story-data-grid-table-floating-actions-action-separator"}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(t,{size:"icon",tooltip:s.t("common:buttons.download"),onClick:r(),children:e.jsx(n,{})}),e.jsx(t,{size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})})]})]})},l={args:{},render:o=>e.jsxs(i,{...o,selectedIds:["prod-1","prod-2"],children:[e.jsx(x,{}),e.jsxs(t,{onClick:r(),children:[e.jsx(w,{}),"Duplicate"]})]})},d={args:{visible:!0},render:o=>e.jsx(i,{...o,children:e.jsxs(t,{onClick:r(),children:[e.jsx(n,{}),"Export all"]})})},p={args:{},render:o=>e.jsx(i,{...o,children:e.jsx(x,{})})},m={args:{visible:!1},render:o=>e.jsx(i,{...o,selectedIds:["prod-1"],children:e.jsx(x,{})})},f={size:{control:"select",options:["sm","default","lg","icon"]},tooltip:{control:"text"},isPending:{control:"boolean"},disabled:{control:"boolean"}},b={args:{size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})},argTypes:f,render:o=>e.jsx(t,{...o})},g={args:{onClick:r(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{}),"Export"]})},argTypes:f,render:o=>e.jsx(t,{...o})},u={args:{isPending:!0,tooltip:s.t("common:buttons.download"),onClick:r(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{}),"Export"]})},argTypes:f,render:o=>e.jsx(t,{...o})},h={args:{disabled:!0,size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})},argTypes:f,render:o=>e.jsx(t,{...o})},A={args:{onClick:r()},argTypes:f,render:o=>e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsxs(t,{...o,size:"sm",children:[e.jsx(n,{}),"sm"]}),e.jsxs(t,{...o,size:"default",children:[e.jsx(n,{}),"default"]}),e.jsxs(t,{...o,size:"lg",children:[e.jsx(n,{}),"lg"]}),e.jsx(t,{...o,size:"icon",tooltip:"icon",children:e.jsx(n,{})})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    className: "pf-story-data-grid-table-floating-actions-action-bar"
  },
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1", "prod-3"]}>
      <SelectedCountChip />
      <div className="pf-story-data-grid-table-floating-actions-action-separator" />
      <div className="pf-story-toolbar">
        <DataTableActionBarAction size="icon" tooltip={i18n.t("common:buttons.download")} onClick={fn()}>
          <Download />
        </DataTableActionBarAction>
        <DataTableActionBarAction size="icon" tooltip={i18n.t("common:buttons.delete")} onClick={fn()}>
          <Trash2 />
        </DataTableActionBarAction>
      </div>
    </ActionBarHarness>
}`,...c.parameters?.docs?.source},description:{story:"What TableSelectionBar renders: the count chip, a divider and Download / Trash icon actions.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1", "prod-2"]}>
      <SelectedCountChip />
      <DataTableActionBarAction onClick={fn()}>
        <Copy />
        Duplicate
      </DataTableActionBarAction>
    </ActionBarHarness>
}`,...l.parameters?.docs?.source},description:{story:"Auto visibility: shown because two rows are selected.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    visible: true
  },
  render: args => <ActionBarHarness {...args}>
      <DataTableActionBarAction onClick={fn()}>
        <Download />
        Export all
      </DataTableActionBarAction>
    </ActionBarHarness>
}`,...d.parameters?.docs?.source},description:{story:"`visible` forced on without any selection.",...d.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => <ActionBarHarness {...args}>
      <SelectedCountChip />
    </ActionBarHarness>
}`,...p.parameters?.docs?.source},description:{story:"Nothing selected and `visible` not forced: the portal renders nothing.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    visible: false
  },
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1"]}>
      <SelectedCountChip />
    </ActionBarHarness>
}`,...m.parameters?.docs?.source},description:{story:"`visible={false}` hides the bar even with a selection.",...m.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: "icon",
    tooltip: i18n.t("common:buttons.delete"),
    onClick: fn(),
    children: <Trash2 />
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...b.parameters?.docs?.source},description:{story:"The icon action TableSelectionBar uses, with its tooltip.",...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: fn(),
    children: <>
        <Download />
        Export
      </>
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...g.parameters?.docs?.source},description:{story:"Default `sm` size with an icon and a label.",...g.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true,
    tooltip: i18n.t("common:buttons.download"),
    onClick: fn(),
    children: <>
        <Download />
        Export
      </>
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...u.parameters?.docs?.source},description:{story:"`isPending` swaps the content for a spinning Loader and disables the button.",...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    size: "icon",
    tooltip: i18n.t("common:buttons.delete"),
    onClick: fn(),
    children: <Trash2 />
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...h.parameters?.docs?.source},description:{story:"Disabled action.",...h.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: fn()
  },
  argTypes: actionArgTypes,
  render: args => <div className="pf-story-toolbar">
      <DataTableActionBarAction {...args} size="sm">
        <Download />
        sm
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="default">
        <Download />
        default
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="lg">
        <Download />
        lg
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="icon" tooltip="icon">
        <Download />
      </DataTableActionBarAction>
    </div>
}`,...A.parameters?.docs?.source},description:{story:"Every size is forced to 28px height (h-7 / size-7).",...A.parameters?.docs?.description}}};const oo=["AsSelectionBar","VisibleWithSelection","ForcedVisible","HiddenWithoutSelection","ForcedHidden","ActionIconWithTooltip","ActionWithLabel","ActionPending","ActionDisabled","ActionSizes"];export{h as ActionDisabled,b as ActionIconWithTooltip,u as ActionPending,A as ActionSizes,g as ActionWithLabel,c as AsSelectionBar,m as ForcedHidden,d as ForcedVisible,p as HiddenWithoutSelection,l as VisibleWithSelection,oo as __namedExportsOrder,eo as default};
