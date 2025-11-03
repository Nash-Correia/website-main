<template>
  <div class="meetings">
    <b-row>
      <b-col cols="12" md="4">
        <b-calendar
          v-model="calendarSelectedDate"
          @context="onContext"
          locale="en-US"
          :hide-header="true"
        ></b-calendar>
      </b-col>
      <b-col cols="12" md="8">
        <div class="upcoming-meeting">
          <a href="/voting-recommendation">
            <h3>
              Upcoming Meetings
              <b-img
                :src="require(`@/assets/images/link.svg`)"
                style="width: 30px; height:20px; display:inline;"
              />
            </h3>
          </a>
          <div
            v-show="calendarSelectedDate"
            @click="calendarSelectedDate = ''"
            style="margin-top: 4px; font-size: 14px; color: #41979b !important; cursor: pointer; font-weight: medium;"
          >
            Reset Select Date
          </div>
          <article class="h-64 overflow-y-scroll" v-if="meetings.length">
            <ul>
              <li v-for="(item, index) in meetings" :key="index">
                <b>{{
                  $dateFns.format(new Date(item.meeting_date), 'MMM dd')
                }}</b>
                <span>{{ item.company_name }}</span>
                <small
                  >{{ item.category }}
                  <a
                    target="_blank"
                    :href="`https://www.iiasadrian.com/mr/${item.id}`"
                    style="font-size: 12px;"
                    >view</a
                  >
                </small>
              </li>
            </ul>
          </article>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { calendarMeetings } from '~/services/calendarMeetings.js'

export default {
  name: 'Meeting',
  data() {
    return {
      calendarSelectedDate: '',
      context: null,
      meetings: [],
      // currentDate: new Date(),
    }
  },

  mounted() {
    this.getCalendarMeetings()
  },

  methods: {
    onContext(ctx) {
      this.context = ctx
      // this.currentDate = this.context.activeDate
      this.getCalendarMeetings()
    },
    async getCalendarMeetings() {
      // const year = this.currentDate.getFullYear()
      // const month = this.currentDate.getMonth() + 1
      // const params = {
      //   year,
      //   month,
      // }
      const response = await calendarMeetings()
      let meetings = response.data
      meetings.sort(function(a, b) {
        return new Date(a.meeting_date) - new Date(b.meeting_date)
      })
      if (this.calendarSelectedDate) {
        let selectedDate = new Date(this.calendarSelectedDate)
        meetings = meetings.filter(meeting => {
          let meetingDate = new Date(meeting.meeting_date.split('T')[0])
          if (selectedDate < meetingDate) {
            return false
          } else if (selectedDate > meetingDate) {
            return false
          } else {
            return true
          }
        })
      }
      this.meetings = meetings
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.meetings {
  background: $grey;
  border-radius: 22px;
  position: relative;
  overflow: hidden;
  padding: 40px;
  @media (max-width: 767.98px) {
    margin-top: 50px;
    margin-right: -15px;
    margin-left: -15px;
    border-radius: 0px;
    padding: 20px;
  }
  &::before {
    @include bgCircle;
    right: -5%;
    top: -14%;
  }
  .b-calendar {
    width: 100%;
    height: 100%;
    border-radius: 22px;
    .b-calendar-inner {
      position: relative;
      width: 100% !important;
      min-width: 100%;
    }
    .b-calendar-grid {
      border: 0;
      padding: 1rem;
      border-radius: 12px;
      height: 100% !important;
      .b-calendar-grid-body {
        .col[data-date] {
          .btn {
            width: 25px;
            height: 25px;
            border-radius: 4px !important;
            @include font-family(inherit, 0.65em, $font-color-1, 400, 1);
            margin-bottom: 10px;
            &.text-muted {
              color: #888 !important;
            }
            &.active {
              color: white;
            }
          }
        }
      }
    }
    .b-calendar-grid-help {
      display: none;
    }
    .b-calendar-grid-caption {
      text-align: left !important;
      margin-bottom: 1rem;
      padding-left: 10px;
    }
    .b-calendar-grid-weekdays {
      border-bottom: 0 !important;
      small {
        @include font-family(inherit, 0.7em, $font-color-1, 400, 1);
      }
    }
    .b-calendar-nav {
      display: block !important;
      @include position(absolute, 20px, 15px, auto, auto);
      margin: 0;
      .btn {
        &:nth-child(odd) {
          display: none;
        }
        width: 30px;
        height: 30px;
        color: $font-color-1 !important;
        background: none !important;
      }
    }
  }

  // upcoming mmetings
  .upcoming-meeting {
    margin-left: 10px;
    @media (max-width: 1199.98px) {
      margin-top: 25px;
    }
    @media (max-width: 767.98px) {
      margin-left: 0px;
    }
    h3 {
      @include font-family(inherit, 1.568em, $font-color-1, 600, 1);
      margin-bottom: 1.5rem;
    }
    article {
      background: white;
      border-radius: 12px;
      padding: 12.5px 25px;
      @media (max-width: 767.98px) {
        padding-right: 5px;
      }
      ul {
        margin: 0;
        padding: 0;
        li {
          @include flex(center, normal);
          text-align: left;
          padding: 11.5px 0;
          font-size: 12px;
          > b {
            font-size: 25px;
            width: 16%;
          }
          > small {
            width: 30%;
            font-size: 16px;
            text-align: right;
            letter-spacing: 1.6px;
          }
          > span {
            font-size: 16px;
            width: 54%;
            letter-spacing: 1.6px;
          }
          @media (max-width: 767.98px) {
            flex-direction: column;
            align-items: flex-start;
            b,
            small,
            span {
              display: block;
              width: 100%;
              text-align: left;
            }
            b {
              font-size: 20px;
            }
          }
        }
      }
    }
  }
}
.btn.btn-primary {
  background-color: #41979b !important;
}
</style>
